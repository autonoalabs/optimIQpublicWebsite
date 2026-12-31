import type { RowDataPacket } from 'mysql2/promise';
import { getPool } from '@/lib/db';

export interface PublicZoomSlot {
  id: number;
  slotDate: string; // YYYY-MM-DD
  dayName: 'Saturday' | 'Sunday' | string;
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  timezone: string;
  label: string;
  capacity: number;
  bookedCount: number;
  remaining: number;
  isFull: boolean;
}

const DEFAULT_TIMEZONE = 'Asia/Dubai'; // GST (UTC+4)
const DEFAULT_WEEKEND_SLOTS: ReadonlyArray<{ start: string; end: string; label: string }> = [
  { start: '10:00:00', end: '10:20:00', label: 'Morning Call' },
  { start: '15:00:00', end: '15:20:00', label: 'Afternoon Call' },
];

let lastSeedCheckAt = 0;

function formatDateIso(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Computes upcoming Saturday and Sunday dates (2 slots per day = 4 slots per weekend)
 * over the next `weekends` weeks starting from today (UTC date).
 */
export function buildUpcomingWeekendSlotRows(weekends = 8): Array<{
  slotDate: string;
  startTime: string;
  endTime: string;
  timezone: string;
  label: string;
}> {
  const now = new Date();
  const todayUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const rows: Array<{
    slotDate: string;
    startTime: string;
    endTime: string;
    timezone: string;
    label: string;
  }> = [];

  const totalDays = weekends * 7;
  for (let offset = 0; offset < totalDays; offset++) {
    const d = new Date(todayUtc.getTime() + offset * 86_400_000);
    const dow = d.getUTCDay(); // 0 = Sunday, 6 = Saturday
    if (dow !== 0 && dow !== 6) continue;
    const slotDate = formatDateIso(d);
    for (const s of DEFAULT_WEEKEND_SLOTS) {
      rows.push({
        slotDate,
        startTime: s.start,
        endTime: s.end,
        timezone: DEFAULT_TIMEZONE,
        label: s.label,
      });
    }
  }
  return rows;
}

/**
 * Idempotently provisions upcoming Saturday & Sunday slots (2 per day) using INSERT IGNORE,
 * so existing rows, capacities, and bookings are never overwritten.
 */
export async function ensureUpcomingWeekendSlots(force = false): Promise<void> {
  if (!force && Date.now() - lastSeedCheckAt < 10 * 60 * 1000) return;

  const pool = getPool();
  const rows = buildUpcomingWeekendSlotRows(8);
  if (rows.length === 0) return;

  const placeholders = rows.map(() => '(?, ?, ?, ?, 1, 0, 1, ?)').join(', ');
  const values: Array<string | number> = [];
  for (const r of rows) {
    values.push(r.slotDate, r.startTime, r.endTime, r.timezone, r.label);
  }

  await pool.execute(
    `INSERT IGNORE INTO zoom_slots
       (slot_date, start_time, end_time, timezone, capacity, booked_count, is_active, label)
     VALUES ${placeholders}`,
    values
  );
  lastSeedCheckAt = Date.now();
}

function getDayName(dateIso: string): string {
  const [y, m, d] = dateIso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][
    dt.getUTCDay()
  ];
}

interface SlotRow extends RowDataPacket {
  id: number;
  slot_date: string | Date;
  start_time: string;
  end_time: string;
  timezone: string;
  capacity: number;
  booked_count: number;
  label: string | null;
}

export function normalizeSlotDate(raw: string | Date): string {
  if (raw instanceof Date) {
    const y = raw.getFullYear();
    const m = String(raw.getMonth() + 1).padStart(2, '0');
    const d = String(raw.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
  return String(raw).slice(0, 10);
}

export async function listUpcomingZoomSlots(): Promise<{
  slots: PublicZoomSlot[];
  nextAvailableSlot: PublicZoomSlot | null;
}> {
  await ensureUpcomingWeekendSlots();
  const pool = getPool();
  const todayIso = formatDateIso(new Date());

  const [rows] = await pool.execute<SlotRow[]>(
    `SELECT id, slot_date, start_time, end_time, timezone, capacity, booked_count, label
     FROM zoom_slots
     WHERE is_active = 1
       AND slot_date >= ?
       AND slot_date <= DATE_ADD(?, INTERVAL 60 DAY)
     ORDER BY slot_date ASC, start_time ASC`,
    [todayIso, todayIso]
  );

  const slots: PublicZoomSlot[] = rows.map((row) => {
    const slotDate = normalizeSlotDate(row.slot_date);
    const capacity = Number(row.capacity);
    const bookedCount = Number(row.booked_count);
    const remaining = Math.max(0, capacity - bookedCount);
    return {
      id: Number(row.id),
      slotDate,
      dayName: getDayName(slotDate),
      startTime: String(row.start_time).slice(0, 5),
      endTime: String(row.end_time).slice(0, 5),
      timezone: row.timezone || DEFAULT_TIMEZONE,
      label: row.label || 'Introduction Call',
      capacity,
      bookedCount,
      remaining,
      isFull: remaining === 0,
    };
  });

  const nextAvailableSlot = slots.find((s) => !s.isFull) ?? null;
  return { slots, nextAvailableSlot };
}

export function computeDurationMinutes(startTime: string, endTime: string): number {
  const [sh, sm] = startTime.slice(0, 5).split(':').map(Number);
  const [eh, em] = endTime.slice(0, 5).split(':').map(Number);
  const diff = eh * 60 + em - (sh * 60 + sm);
  return diff > 0 ? diff : 20;
}

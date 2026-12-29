import { redirect } from 'next/navigation';

export default async function ThankYouRedirectPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const resolved = await searchParams;
  const type = resolved?.type;
  if (type === 'consultant') redirect('/thank-you-consultant');
  if (type === 'firm') redirect('/thank-you-firm');
  if (type === 'contact' || type === 'message') redirect('/thank-you-message');
  redirect('/thank-you-client');
}

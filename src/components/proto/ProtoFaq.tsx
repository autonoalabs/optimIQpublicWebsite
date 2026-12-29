'use client';

import React from 'react';

export interface ProtoFaqItem {
  q: string;
  a: string;
}

export function ProtoFaq({
  id = 'faq',
  title,
  items,
  paddingTop,
}: {
  id?: string;
  title: string;
  items: ProtoFaqItem[];
  paddingTop?: number;
}) {
  return (
    <section className="faq" id={id} style={paddingTop !== undefined ? { paddingTop } : undefined}>
      <div className="wrap" style={{ maxWidth: 900 }}>
        <h2 style={{ marginBottom: 28 }}>{title}</h2>
        <div>
          {items.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

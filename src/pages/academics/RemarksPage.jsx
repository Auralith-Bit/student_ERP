import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, List } from '../../components/ui/index.js';

export default function RemarksPage(){
  return (
    <Card>
      <List items={D.remarks.map(r => ({
        icon: r.type === 'Merits' ? '★' : r.type === 'Demerits' ? '⚠' : 'ℹ',
        iconBg: r.type === 'Merits' ? 'var(--ok-bg)' : r.type === 'Demerits' ? 'var(--warn-bg)' : 'var(--sky-light)',
        iconColor: r.type === 'Merits' ? 'var(--ok)' : r.type === 'Demerits' ? 'var(--warn)' : 'var(--royal)',
        title: r.point,
        subtitle: `${r.note} · ${r.date}`,
        tag: r.type,
        tagClass: r.type === 'Merits' ? 'ok' : r.type === 'Demerits' ? 'bad' : 'warn',
      }))} />
    </Card>
  );
}

import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, List } from '../../components/ui/index.js';

export default function LmsPage(){
  return (
    <Card>
      <List items={D.lms.map(l => ({
        icon: l.type === 'PDF' ? '📄' : l.type === 'Video' ? '🎬' : '📝',
        iconBg: l.type === 'PDF' ? 'var(--bad-bg)' : l.type === 'Video' ? 'var(--warn-bg)' : 'var(--sky-light)',
        iconColor: l.type === 'PDF' ? 'var(--bad)' : l.type === 'Video' ? 'var(--warn)' : 'var(--royal)',
        title: l.title,
        subtitle: `${l.subject} · ${l.size}`,
        tag: l.type,
      }))} />
    </Card>
  );
}

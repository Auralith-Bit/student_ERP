import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, List } from '../../components/ui/index.js';

export default function HomeworkPage(){
  return (
    <Card>
      <List items={D.homework.map(h => ({
        title: `${h.subject} — ${h.title}`,
        subtitle: `Assigned ${h.assigned} · Due ${h.due}`,
        tag: h.status,
        tagClass: h.status === 'Submitted' ? 'ok' : 'warn',
      }))} />
    </Card>
  );
}

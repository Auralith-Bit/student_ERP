import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, List } from '../../components/ui/index.js';

export default function AssignmentPage(){
  return (
    <Card>
      <List items={D.assignments.map(a => ({
        title: `${a.subject} — ${a.title}`,
        subtitle: `Due ${a.due} · Weight ${a.weight}`,
        tag: a.status,
        tagClass: 'warn',
      }))} />
    </Card>
  );
}

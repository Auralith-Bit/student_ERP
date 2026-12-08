import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, List } from '../../components/ui/index.js';

export default function LibraryPage(){
  return (
    <Card title="Library Book Status">
      <List items={D.library.map(l => ({
        icon: '📚',
        title: l.book,
        subtitle: `Issued ${l.issued} · Due ${l.due}`,
        tag: l.status,
        tagClass: l.status === 'Issued' ? 'warn' : 'ok',
      }))} />
    </Card>
  );
}

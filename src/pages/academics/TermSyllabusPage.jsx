import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, List } from '../../components/ui/index.js';

export default function TermSyllabusPage(){
  return (
    <Card>
      <List items={D.termSyllabus.map(t => ({
        title: `${t.subject} — ${t.term}`,
        subtitle: t.chapters,
      }))} />
    </Card>
  );
}

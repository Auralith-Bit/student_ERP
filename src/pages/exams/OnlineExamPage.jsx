import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, List } from '../../components/ui/index.js';

export default function OnlineExamPage(){
  return (
    <Card title="Online Exam">
      <List items={D.onlineExam.map(o => ({
        title: o.title,
        subtitle: `${o.date} · ${o.duration}${o.score ? ` · Score ${o.score}` : ''}`,
        tag: o.status,
        tagClass: o.status === 'Upcoming' ? 'ok' : 'info',
      }))} />
    </Card>
  );
}

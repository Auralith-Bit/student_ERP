import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, List } from '../../components/ui/index.js';

export default function OnlineClassPage(){
  return (
    <Card>
      <List items={D.onlineClasses.map(c => ({
        title: c.subject,
        subtitle: `${c.time} · ${c.link}`,
        tag: c.status,
        tagClass: c.status === 'Upcoming' ? 'ok' : 'info',
      }))} />
    </Card>
  );
}

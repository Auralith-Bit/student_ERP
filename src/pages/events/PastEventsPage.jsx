import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, List } from '../../components/ui/index.js';

export default function PastEventsPage(){
  return (
    <Card title="Past Events">
      <List items={D.events.past.map(e => ({ icon: '📸', title: e.title, subtitle: e.date }))} />
    </Card>
  );
}

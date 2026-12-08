import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, List } from '../../components/ui/index.js';

export default function UpcomingEventsPage(){
  return (
    <Card title="Upcoming Events">
      <List items={D.events.upcoming.map(e => ({ icon: '🎉', title: e.title, subtitle: e.date, tag: 'Upcoming', tagClass: 'ok' }))} />
    </Card>
  );
}

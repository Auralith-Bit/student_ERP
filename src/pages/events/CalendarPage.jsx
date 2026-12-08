import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, List } from '../../components/ui/index.js';

export default function CalendarPage(){
  return (
    <Card title="Calendar">
      <List items={[
        ...D.holidays.map(h => ({ icon: '🌴', title: h.name, subtitle: h.date, tag: 'Holiday', tagClass: 'warn' })),
        ...D.events.upcoming.map(e => ({ icon: '🎉', title: e.title, subtitle: e.date, tag: 'Event', tagClass: 'ok' })),
      ]} />
    </Card>
  );
}

import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, List } from '../../components/ui/index.js';

export default function HolidaysPage(){
  return (
    <Card title="Holidays">
      <List items={D.holidays.map(h => ({ icon: '🌴', title: h.name, subtitle: h.date }))} />
    </Card>
  );
}

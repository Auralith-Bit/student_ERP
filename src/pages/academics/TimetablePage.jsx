import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, DataTable } from '../../components/ui/index.js';

export default function TimetablePage(){
  return (
    <Card>
      {Object.entries(D.timetable).map(([day, rows]) => (
        <div key={day} style={{ marginBottom: 20 }}>
          <div className="name-sub" style={{ textTransform: 'uppercase', letterSpacing: '.04em', fontSize: 11, marginBottom: 8 }}>{day}</div>
          <DataTable columns={['Time', 'Subject']} rows={rows} width={520} />
        </div>
      ))}
    </Card>
  );
}

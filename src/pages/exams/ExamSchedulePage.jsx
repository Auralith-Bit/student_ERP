import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, DataTable } from '../../components/ui/index.js';

export default function ExamSchedulePage(){
  return (
    <Card title="Exam Schedule">
      <DataTable columns={['Exam', 'Subject', 'Date', 'Time']} rows={D.examSchedule.map(e => [e.exam, e.subject, e.date, e.time])} />
    </Card>
  );
}

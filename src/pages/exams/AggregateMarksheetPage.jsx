import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, DataTable } from '../../components/ui/index.js';

export default function AggregateMarksheetPage(){
  return (
    <Card title="Aggregate MarkSheet">
      <DataTable columns={['Subject', 'Theory', 'Practical', 'Total', 'Grade']} rows={D.markSheet.map(m => [m.subject, m.theory, m.practical, m.total, m.grade])} />
      <div className="name-sub" style={{ marginTop: 10 }}>Showing latest term. Switch the academic year from Setup to view previous terms.</div>
    </Card>
  );
}

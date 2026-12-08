import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, DataTable } from '../../components/ui/index.js';

export default function MarksheetPage(){
  return (
    <Card title="Mark Sheet">
      <DataTable columns={['Subject', 'Theory', 'Practical', 'Total', 'Grade']} rows={D.markSheet.map(m => [m.subject, m.theory, m.practical, m.total, m.grade])} />
    </Card>
  );
}

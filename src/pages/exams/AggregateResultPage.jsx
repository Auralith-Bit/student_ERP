import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, DataTable } from '../../components/ui/index.js';

export default function AggregateResultPage(){
  return (
    <Card title="Aggregate Result Summary">
      <DataTable columns={['Term', 'Average', 'GPA', 'Result']} rows={D.aggregateResultSummary.map(a => [a.term, `${a.avg}%`, a.gpa, a.result])} />
    </Card>
  );
}

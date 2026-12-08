import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, StatGrid } from '../../components/ui/index.js';

export default function ResultSummaryPage(){
  return (
    <>
      <StatGrid items={[
        { label: 'Average', value: `${D.resultSummary.avg}%` },
        { label: 'GPA', value: D.resultSummary.gpa },
        { label: 'Rank', value: `${D.resultSummary.rank} / ${D.resultSummary.outOf}` },
        { label: 'Result', value: D.resultSummary.result, color: 'var(--ok)' },
      ]} />
      <Card>{D.resultSummary.exam}</Card>
    </>
  );
}

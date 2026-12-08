import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { getAcademicYear } from '../../lib/portalState.js';
import { Card, StatGrid } from '../../components/ui/index.js';

export default function ContinuationPage(){
  return (
    <>
      <StatGrid items={[
        { label: 'Status', value: D.continuationForm.status, color: 'var(--ok)' },
        { label: 'Next Class', value: D.continuationForm.nextYearClass },
        { label: 'Submitted On', value: D.continuationForm.submittedOn },
        { label: 'Academic Year', value: getAcademicYear() },
      ]} />
      <Card>{D.continuationForm.note}</Card>
    </>
  );
}

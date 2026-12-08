import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card } from '../../components/ui/index.js';

export default function AdmissionPage(){
  return (
    <Card title="Admission Procedure">
      <ol className="st-steps">
        {D.admissionSteps.map((s, i) => <li key={i}>{s}</li>)}
      </ol>
    </Card>
  );
}

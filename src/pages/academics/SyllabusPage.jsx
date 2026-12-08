import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, Progress } from '../../components/ui/index.js';

export default function SyllabusPage(){
  return (
    <Card>
      <div style={{ padding: '8px 4px' }}>
        {D.syllabus.map(s => <Progress key={s.subject} label={s.subject} pct={s.done} />)}
      </div>
    </Card>
  );
}

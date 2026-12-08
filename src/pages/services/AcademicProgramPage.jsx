import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, List } from '../../components/ui/index.js';

export default function AcademicProgramPage(){
  return (
    <Card title="Academic Program">
      <List items={D.programs.map(p => ({ icon: '🎓', title: p }))} />
    </Card>
  );
}

import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, List } from '../../components/ui/index.js';

export default function ExecutivesPage(){
  return (
    <Card title="Executives">
      <List items={D.executives.map(e => ({ icon: '👤', title: e.name, subtitle: e.role }))} />
    </Card>
  );
}

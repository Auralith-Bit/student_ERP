import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, List } from '../../components/ui/index.js';

export default function FacilitiesPage(){
  return (
    <Card title="Available Facilities">
      <List items={D.facilities.map(f => ({ icon: '🏫', title: f }))} />
    </Card>
  );
}

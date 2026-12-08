import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, List } from '../../components/ui/index.js';

export default function NoticePage(){
  return (
    <Card title="Notice Board">
      <List items={D.notices.map(n => ({ icon: '📢', title: n.title, subtitle: n.date, tag: n.type }))} />
    </Card>
  );
}

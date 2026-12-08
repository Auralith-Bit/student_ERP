import React from 'react';
import { ACADEMIC_YEARS } from '../../data/index.js';
import { getAcademicYear, refresh, setAcademicYear } from '../../lib/portalState.js';
import { toast } from '../../lib/util.js';
import { Card, List } from '../../components/ui/index.js';

export default function SwitchYearPage(){
  const academicYear = getAcademicYear();

  return (
    <Card title="Switch Year">
      <List items={ACADEMIC_YEARS.map((y, i) => ({
        icon: '🗓️',
        title: y,
        subtitle: i === 0 ? 'Current academic year' : 'Previous academic year',
        tag: academicYear === y ? 'Active' : 'Switch',
        tagClass: academicYear === y ? 'ok' : 'info',
        onClick: () => { if (academicYear !== y){ setAcademicYear(y); toast(`Switched to ${y}.`); refresh(); } },
      }))} />
    </Card>
  );
}

import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { getProfile } from '../../lib/portalState.js';
import { tagClass } from '../../lib/util.js';
import { Card, List, StatGrid } from '../../components/ui/index.js';

export default function AttendancePage(){
  return (
    <>
      <StatGrid items={[
        { label: 'Overall', value: `${getProfile().attendance}%`, color: 'var(--ok)' },
        { label: 'Present Days', value: D.attendanceLog.filter(a => a.status === 'Present').length },
        { label: 'Late Days', value: D.attendanceLog.filter(a => a.status === 'Late').length },
        { label: 'Absent Days', value: D.attendanceLog.filter(a => a.status === 'Absent').length },
      ]} />
      <Card title="Attendance Log">
        <List items={D.attendanceLog.map(a => ({
          icon: a.status === 'Present' ? '✓' : a.status === 'Late' ? '⏰' : '✕',
          iconBg: a.status === 'Present' ? 'var(--ok-bg)' : a.status === 'Late' ? 'var(--warn-bg)' : 'var(--bad-bg)',
          iconColor: a.status === 'Present' ? 'var(--ok)' : a.status === 'Late' ? 'var(--warn)' : 'var(--bad)',
          title: a.date,
          subtitle: `In ${a.in} · Out ${a.out}`,
          tag: a.status,
          tagClass: tagClass(a.status),
        }))} />
      </Card>
    </>
  );
}

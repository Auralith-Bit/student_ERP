import React from 'react';
import { go } from '../lib/router.js';
import { STUDENT_DATA as D } from '../data/index.js';
import { getProfile } from '../lib/portalState.js';
import { initials } from '../lib/util.js';
import { StatGrid } from '../components/ui/index.js';

const HOME_LINKS = [
  { id: 'sp-timetable', icon: '🗓️', label: 'Time Table' },
  { id: 'sp-attendance', icon: '✅', label: 'Attendance' },
  { id: 'sp-homework', icon: '📗', label: 'Homework' },
  { id: 'sp-exam-schedule', icon: '📝', label: 'Exam Schedule' },
  { id: 'sp-marksheet', icon: '🏆', label: 'Mark Sheet' },
  { id: 'sp-fees', icon: '💰', label: 'Fee Details' },
  { id: 'sp-notice', icon: '📢', label: 'Notice Board' },
  { id: 'sp-gallery', icon: '🖼️', label: 'Gallery' },
];

export default function HomePage(){
  const p = getProfile();

  return (
    <>
      <div className="profile-hero">
        <div className="big-avatar">{initials(p.name)}</div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22 }}>{p.name}</div>
          <div className="name-sub" style={{ marginTop: 4, fontSize: 13 }}>
            {p.id} · {p.cls} — {p.sec} · Roll {p.roll} · {p.house}
          </div>
          <div style={{ marginTop: 10 }}>
            <span className="chip info">Guardian: {p.guardian}</span>
          </div>
        </div>
      </div>
      <StatGrid items={[
        { label: 'Attendance', value: `${p.attendance}%`, color: 'var(--ok)' },
        { label: 'Overall Average', value: `${D.resultSummary.avg}%` },
        { label: 'GPA', value: D.resultSummary.gpa },
        { label: 'Fees Due', value: `NPR ${D.feeDetails.due.toLocaleString()}`, color: D.feeDetails.due ? 'var(--bad)' : 'var(--ok)' },
      ]} />
      <div className="grid-3">
        {HOME_LINKS.map(l => (
          <div className="card" key={l.id} style={{ cursor: 'pointer' }} onClick={() => go(l.id)}>
            <div className="card-body quick-link">
              <div className="ic-box">{l.icon}</div>
              <div className="ql-label">{l.label}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

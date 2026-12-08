import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { getProfile } from '../../lib/portalState.js';
import { toast } from '../../lib/util.js';
import { Card, KV } from '../../components/ui/index.js';

function downloadAdmitCard(){
  const p = getProfile();
  const lines = [
    `Admit Card — ${D.admitCard.exam}`,
    `Student: ${p.name}`,
    `Roll No.: ${p.roll}`,
    `Class: ${p.cls} - ${p.sec}`,
    `Centre: ${D.admitCard.centre}`,
    `Seat No.: ${D.admitCard.seat}`,
  ].join('\n');
  const blob = new Blob([lines], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `admit-card-${p.id}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast('Admit card downloaded.');
}

export default function AdmitCardPage(){
  return (
    <Card
      title="Admit Card"
      action={<button className="btn sm primary" onClick={downloadAdmitCard}>⬇ Download Admit Card</button>}
    >
      <KV rows={[
        { k: 'Student', v: getProfile().name },
        { k: 'Roll No.', v: getProfile().roll },
        { k: 'Class', v: `${getProfile().cls} - ${getProfile().sec}` },
        { k: 'Exam', v: D.admitCard.exam },
        { k: 'Centre', v: D.admitCard.centre },
        { k: 'Seat No.', v: D.admitCard.seat },
      ]} />
    </Card>
  );
}

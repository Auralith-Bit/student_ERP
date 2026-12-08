import React from 'react';
import { applyLeave, getLeaveRequests } from '../../lib/portalState.js';
import { tagClass, toast } from '../../lib/util.js';
import { Card, List } from '../../components/ui/index.js';

export default function LeavePage(){
  const [from, setFrom] = React.useState('');
  const [to, setTo] = React.useState('');
  const [reason, setReason] = React.useState('');

  const submit = () => {
    if (!from || !reason.trim()){
      toast('Please fill the date and reason.');
      return;
    }
    applyLeave({ from, to: to || from, reason: reason.trim(), status: 'Pending' });
    setFrom(''); setTo(''); setReason('');
  };

  return (
    <div className="grid-2">
      <Card
        title="Apply For Leave"
        action={
          <button className="btn sm primary" onClick={submit}>
            <span style={{ fontSize: 14, lineHeight: 1 }}>+</span> Submit Request
          </button>
        }
      >
        <div className="form-grid">
          <div className="form-row"><label>From</label><input type="date" value={from} onChange={e => setFrom(e.target.value)} /></div>
          <div className="form-row"><label>To (optional)</label><input type="date" value={to} onChange={e => setTo(e.target.value)} /></div>
        </div>
        <div className="form-row"><label>Reason</label><textarea placeholder="e.g. Fever, resting at home" value={reason} onChange={e => setReason(e.target.value)} /></div>
        <button className="btn primary" onClick={submit}>Submit Request</button>
      </Card>
      <Card title="My Leave Requests">
        <List items={getLeaveRequests().map((l, i) => ({
          title: `${l.from}${l.to !== l.from ? ` → ${l.to}` : ''}`,
          subtitle: l.reason,
          tag: l.status,
          tagClass: tagClass(l.status),
        }))} />
      </Card>
    </div>
  );
}

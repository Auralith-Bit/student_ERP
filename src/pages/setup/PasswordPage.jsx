import React from 'react';
import { toast } from '../../lib/util.js';
import { Card } from '../../components/ui/index.js';

export default function PasswordPage(){
  const [cur, setCur] = React.useState('');
  const [next, setNext] = React.useState('');
  const [confirm, setConfirm] = React.useState('');

  const submit = () => {
    if (!cur || !next || !confirm){ toast('Fill in all fields.'); return; }
    if (next.length < 6){ toast('New password must be at least 6 characters.'); return; }
    if (next !== confirm){ toast('New passwords do not match.'); return; }
    toast('Password updated successfully.');
    setCur(''); setNext(''); setConfirm('');
  };

  return (
    <Card title="Change Password">
      <div className="form-grid">
        <div className="form-row"><label>Current Password</label><input type="password" placeholder="••••••••" value={cur} onChange={e => setCur(e.target.value)} /></div>
        <div className="form-row"><label>New Password</label><input type="password" placeholder="••••••••" value={next} onChange={e => setNext(e.target.value)} /></div>
      </div>
      <div className="form-row"><label>Confirm New Password</label><input type="password" placeholder="••••••••" value={confirm} onChange={e => setConfirm(e.target.value)} /></div>
      <button className="btn primary" onClick={submit}>Update Password</button>
    </Card>
  );
}

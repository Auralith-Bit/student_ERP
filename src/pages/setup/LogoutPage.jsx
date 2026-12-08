import React from 'react';
import { toast } from '../../lib/util.js';
import { Card } from '../../components/ui/index.js';

export default function LogoutPage(){
  return (
    <Card title="Log Out">
      <p style={{ color: 'var(--muted)', fontSize: 13, marginTop: 0 }}>You'll be signed out of AuraTrack on this device.</p>
      <button className="btn danger" onClick={() => toast('Signed out — see you tomorrow!')}>Confirm Log Out</button>
    </Card>
  );
}

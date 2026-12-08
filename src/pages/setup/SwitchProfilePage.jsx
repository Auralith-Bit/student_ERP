import React from 'react';
import { PROFILES } from '../../data/index.js';
import { getProfile, switchProfile } from '../../lib/portalState.js';
import { Card, List } from '../../components/ui/index.js';

export default function SwitchProfilePage(){
  return (
    <Card title="Switch Profiles">
      <List items={PROFILES.map(p => ({
        icon: '👤',
        title: p.name,
        subtitle: `${p.cls} - ${p.sec} · ${p.id}`,
        tag: p.id === getProfile().id ? 'Active' : 'Switch',
        tagClass: p.id === getProfile().id ? 'ok' : 'info',
        onClick: () => { if (p.id !== getProfile().id) switchProfile(p.id); },
      }))} />
    </Card>
  );
}

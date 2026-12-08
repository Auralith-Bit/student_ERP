import React from 'react';
import { SOCIAL_LINKS } from '../../data/index.js';
import { SOCIAL_KEYS, SOCIAL_LABELS } from '../../config/social.js';
import { Card } from '../../components/ui/index.js';

export default function SocialPage({ id }){
  const name = SOCIAL_LABELS[id];

  return (
    <Card title={name}>
      <p style={{ color: 'var(--muted)', fontSize: 13, marginTop: 0 }}>Follow AuraTrack on {name} to stay updated with the latest school news and highlights.</p>
      <button className="btn primary" onClick={() => window.open(SOCIAL_LINKS[SOCIAL_KEYS[id]], '_blank', 'noopener,noreferrer')}>Open {name}</button>
    </Card>
  );
}

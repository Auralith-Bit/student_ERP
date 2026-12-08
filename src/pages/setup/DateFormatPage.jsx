import React from 'react';
import { getDateFormat, refresh, setDateFormat } from '../../lib/portalState.js';
import { Card, List } from '../../components/ui/index.js';

export default function DateFormatPage(){
  const dateFormat = getDateFormat();

  return (
    <Card title="Date Format">
      <List items={[
        { title: 'Bikram Sambat (BS)', subtitle: 'e.g. 2083-04-12', tag: dateFormat === 'BS' ? 'Selected' : 'Choose', tagClass: dateFormat === 'BS' ? 'ok' : 'info', onClick: () => { setDateFormat('BS'); refresh(); } },
        { title: 'Gregorian (AD)', subtitle: 'e.g. 2026-07-26', tag: dateFormat === 'AD' ? 'Selected' : 'Choose', tagClass: dateFormat === 'AD' ? 'ok' : 'info', onClick: () => { setDateFormat('AD'); refresh(); } },
      ]} />
    </Card>
  );
}

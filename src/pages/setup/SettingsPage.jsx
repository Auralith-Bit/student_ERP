import React from 'react';
import { getSettings, refresh, updateSetting } from '../../lib/portalState.js';
import { toast } from '../../lib/util.js';
import { Card, Toggle } from '../../components/ui/index.js';

export default function SettingsPage(){
  const settings = getSettings();

  return (
    <Card title="Setting">
      <div className="st-list">
        <Toggle checked={settings.push} onChange={v => { updateSetting('push', v); refresh(); }} label="Push Notifications" sub="Homework, attendance & notices" />
        <Toggle checked={settings.email} onChange={v => { updateSetting('email', v); refresh(); }} label="Email Alerts" sub="Weekly summary email" />
        <Toggle checked={settings.dark} onChange={v => { updateSetting('dark', v); toast(v ? 'Dark theme enabled.' : 'Dark theme disabled.'); }} label="Dark Theme" sub="Use dark colours in this portal" />
      </div>
    </Card>
  );
}

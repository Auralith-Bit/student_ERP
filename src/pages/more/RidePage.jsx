import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, KV, List } from '../../components/ui/index.js';

export default function RidePage(){
  return (
    <>
      <KV rows={[
        { k: 'Pickup', v: D.ride.pickup },
        { k: 'Drop', v: D.ride.drop },
        { k: 'Driver', v: D.ride.driver },
        { k: 'Contact', v: D.ride.contact },
      ]} />
      <Card title="Ride">
        <List items={[{ icon: '🚌', title: D.ride.route, subtitle: `${D.ride.driver} · ${D.ride.contact}`, tag: D.ride.vehicle }]} />
      </Card>
    </>
  );
}

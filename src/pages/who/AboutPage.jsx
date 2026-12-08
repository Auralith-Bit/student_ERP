import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card } from '../../components/ui/index.js';

export default function AboutPage(){
  return <Card title="About Us">{D.about}</Card>;
}

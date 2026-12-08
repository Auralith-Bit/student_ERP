import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card } from '../../components/ui/index.js';

export default function GalleryPage(){
  return (
    <Card>
      <div className="gallery-grid">
        {D.gallery.map((g, i) => (
          <div className="gallery-tile" key={i} style={{ background: g.c }}>
            <span>{g.t}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

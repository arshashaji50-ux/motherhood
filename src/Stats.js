import React from 'react';
import './Stats.css';

const STATS = [
  { value: '4.9/5',  label: 'Client Rating'  },
  { value: '12k+',   label: 'Total Nodes'     },
  { value: '98%',    label: 'Retention'       },
  { value: '12.4x',  label: 'Growth'          },
];

export default function Stats() {
  return (
    <section className="stats">
      <div className="container stats__grid">
        {STATS.map(({ value, label }, i) => (
          <div className="stat" key={label}>
            <span className="stat-val">{value}</span>
            <span className="stat-lbl">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

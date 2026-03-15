import React from 'react';
import { Card } from 'react-bootstrap';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell, Legend,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: '#0a0a0a',
        border: '1px solid #1f1f1f',
        borderRadius: 8,
        padding: '8px 14px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.78rem',
        color: '#fff',
      }}
    >
      <p style={{ margin: 0, marginBottom: 4, color: '#9ca3af' }}>{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ margin: 0, color: p.fill }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
};

export default function SkillsChart({ matchedSkills = [], missingSkills = [] }) {
  // Build per-category data from skill arrays
  const categorize = (skills) => {
    const map = {};
    skills.forEach((s) => {
      const cat = s.category || 'General';
      map[cat] = (map[cat] || 0) + 1;
    });
    return map;
  };

  const matchedMap = categorize(matchedSkills);
  const missingMap = categorize(missingSkills);
  const allCategories = Array.from(
    new Set([...Object.keys(matchedMap), ...Object.keys(missingMap)])
  );

  const data = allCategories.map((cat) => ({
    category: cat,
    Matched: matchedMap[cat] || 0,
    Missing: missingMap[cat] || 0,
  }));

  return (
    <Card className="h-100 fade-up fade-up-2">
      <Card.Body className="py-4">
        <p className="section-eyebrow">Skills Breakdown</p>
        <h3 className="section-title">By Category</h3>

        {data.length === 0 ? (
          <div className="text-center py-4" style={{ color: 'var(--brand-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
            No skill data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data} barCategoryGap="30%" barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
              <XAxis
                dataKey="category"
                tick={{ fontFamily: 'var(--font-mono)', fontSize: 11, fill: '#6b7280' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontFamily: 'var(--font-mono)', fontSize: 11, fill: '#6b7280' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.04)' }} />
              <Legend
                wrapperStyle={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', paddingTop: 12 }}
              />
              <Bar dataKey="Matched" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Missing" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </Card.Body>
    </Card>
  );
}

import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import Card from '../../ui/Card';

const InventoryStatusChart = ({ inventory = [] }) => {
  const chartData = inventory.length > 0
    ? inventory.slice(0, 6).map((item) => ({
        name: item.ingredientName || item.name || 'Item',
        current: item.quantity || 0,
        minThreshold: item.minimumStock || item.minStock || 10,
      }))
    : [{ name: 'No Inventory', current: 0, minThreshold: 0 }];

  return (
    <Card title="Inventory Stock Levels" subtitle="Current quantity vs minimum reorder thresholds">
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
            <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
            <Tooltip
              contentStyle={{ background: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px', color: '#f8fafc' }}
            />
            <Legend verticalAlign="top" wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
            <Bar dataKey="current" name="Stock Level" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="minThreshold" name="Min Threshold" fill="#f43f5e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default InventoryStatusChart;

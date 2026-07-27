import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import Card from '../../ui/Card';

const RevenueTrendChart = ({ bills = [], orders = [] }) => {
  // Aggregate real daily revenue from MongoDB paid bills or completed orders
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  const last7DaysMap = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dayName = days[d.getDay()];
    const dateStr = d.toISOString().split('T')[0];
    last7DaysMap.push({ name: dayName, dateStr, revenue: 0 });
  }

  const items = bills.length > 0
    ? bills.filter((b) => b.paymentStatus === 'Paid')
    : orders.filter((o) => ['Completed', 'Paid', 'Served'].includes(o.status));

  items.forEach((item) => {
    const itemDate = new Date(item.createdAt || item.updatedAt).toISOString().split('T')[0];
    const match = last7DaysMap.find((d) => d.dateStr === itemDate);
    if (match) {
      const amount = item.totalAmount || item.finalAmount || item.subtotal || 0;
      match.revenue += Number(amount);
    }
  });

  const chartData = last7DaysMap.map(({ name, revenue }) => ({ name, revenue }));

  return (
    <Card title="Revenue Trend" subtitle="Daily gross revenue overview ($)">
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
            <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
            <Tooltip
              contentStyle={{ background: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px', color: '#f8fafc' }}
              formatter={(val) => [`$${val}`, 'Revenue']}
            />
            <Area type="monotone" dataKey="revenue" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default RevenueTrendChart;

import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import Card from '../../ui/Card';

const ReservationsChart = ({ reservations = [] }) => {
  // Aggregate guest bookings from MongoDB reservations
  const hourCounts = reservations.reduce((acc, res) => {
    const time = res.reservationTime || res.time || '12:00 PM';
    const hour = time.split(':')[0] + ' ' + (time.includes('PM') ? 'PM' : 'AM');
    acc[hour] = (acc[hour] || 0) + (res.partySize || res.numberOfGuests || 1);
    return acc;
  }, {});

  const chartData = Object.keys(hourCounts).length > 0
    ? Object.entries(hourCounts).map(([hour, guests]) => ({ hour, guests }))
    : [{ hour: 'No Bookings', guests: 0 }];

  return (
    <Card title="Reservations Trend" subtitle="Hourly guest bookings & capacity demand">
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
            <XAxis dataKey="hour" stroke="#94a3b8" fontSize={11} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
            <Tooltip
              contentStyle={{ background: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px', color: '#f8fafc' }}
            />
            <Bar dataKey="guests" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default ReservationsChart;

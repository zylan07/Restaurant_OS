import React from 'react';
import Card from '../ui/Card';
import EmptyState from '../ui/EmptyState';
import { formatTime } from '../../utils/dateFormatter';
import { Calendar, Users, Clock, CheckCircle } from 'lucide-react';

const RecentReservations = ({ reservations = [] }) => {
  if (!reservations || reservations.length === 0) {
    return (
      <Card title="Today's Table Reservations" subtitle="Guest bookings scheduled for today">
        <EmptyState
          title="No reservations today"
          description="Upcoming table bookings will appear here."
          icon={Calendar}
        />
      </Card>
    );
  }

  return (
    <Card title="Today's Table Reservations" subtitle="Guest bookings scheduled for today">
      <div className="space-y-3">
        {reservations.slice(0, 5).map((res) => (
          <div
            key={res._id || res.id}
            className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex items-center justify-between hover:border-slate-700 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold text-xs shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-200">{res.customerName || res.guestName || 'Guest Reservation'}</h4>
                <div className="flex items-center space-x-3 text-[11px] text-slate-400 mt-0.5">
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3 text-slate-500" /> {res.partySize || res.numberOfGuests || 2} Guests
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-500" /> {res.reservationTime ? formatTime(res.reservationTime) : '7:00 PM'}
                  </span>
                </div>
              </div>
            </div>

            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-semibold flex items-center gap-1">
              <CheckCircle className="w-3 h-3" /> {res.status || 'Confirmed'}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default RecentReservations;

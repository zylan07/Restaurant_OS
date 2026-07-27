import React from 'react';
import { Calendar, Users, Phone, ShieldCheck } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { formatDate, formatTime } from '../../utils/dateFormatter';

const ReservationCard = ({ reservation, onUpdateStatus, onDelete }) => {
  return (
    <Card className="hover:border-slate-700 transition-colors flex flex-col justify-between space-y-4">
      <div>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-100">
              {reservation.customerName || reservation.guestName || 'Guest Reservation'}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
              <Phone className="w-3 h-3 text-slate-500" /> {reservation.phone || 'No phone provided'}
            </p>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30 text-[10px] font-semibold flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" /> {reservation.status || 'Confirmed'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-4 p-3 bg-slate-950/60 rounded-lg border border-slate-800/80 text-xs">
          <div>
            <span className="text-slate-500 block text-[10px]">Party Size</span>
            <span className="font-bold text-slate-200 flex items-center gap-1">
              <Users className="w-3 h-3 text-brand-400" /> {reservation.partySize || reservation.numberOfGuests || 2} Guests
            </span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px]">Schedule</span>
            <span className="font-bold text-slate-200 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-blue-400" /> {formatDate(reservation.reservationDate || new Date())} {formatTime(reservation.reservationTime || '19:00')}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-800">
        <Button variant="ghost" size="sm" onClick={() => onUpdateStatus(reservation._id, 'Completed')}>
          Seated
        </Button>
        <Button variant="danger" size="sm" onClick={() => onDelete(reservation._id)}>
          Cancel
        </Button>
      </div>
    </Card>
  );
};

export default ReservationCard;

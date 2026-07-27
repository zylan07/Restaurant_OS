import React from 'react';
import { CheckCircle2, Clock, XCircle } from 'lucide-react';

const PaymentStatusBadge = ({ status = 'Pending' }) => {
  switch (status) {
    case 'Paid':
      return (
        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
          <CheckCircle2 className="w-3 h-3" />
          <span>Paid</span>
        </span>
      );
    case 'Cancelled':
      return (
        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
          <XCircle className="w-3 h-3" />
          <span>Cancelled</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
          <Clock className="w-3 h-3" />
          <span>Pending Payment</span>
        </span>
      );
  }
};

export default PaymentStatusBadge;

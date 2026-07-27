import React from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { formatCurrency } from '../../utils/currencyFormatter';
import { formatDate, formatTime } from '../../utils/dateFormatter';
import { Printer, CheckCircle, CreditCard, ShieldCheck } from 'lucide-react';

const InvoiceCard = ({ isOpen, onClose, bill }) => {
  if (!bill) return null;

  const handlePrint = () => {
    window.print();
  };

  const subtotal = bill.subtotalAmount || bill.subtotal || bill.totalAmount * 0.9 || 0;
  const tax = bill.taxAmount || bill.totalAmount * 0.1 || 0;
  const grandTotal = bill.totalAmount || bill.amount || 0;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="POS Tax Invoice Receipt"
      maxWidth="max-w-md"
      footer={
        <div className="flex items-center justify-between w-full">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button icon={Printer} size="sm" onClick={handlePrint}>
            Print Receipt
          </Button>
        </div>
      }
    >
      <div className="printable-area space-y-4 text-xs font-mono text-slate-200">
        {/* Receipt Header */}
        <div className="text-center pb-3 border-b border-dashed border-slate-700">
          <h2 className="text-lg font-black text-slate-100 uppercase tracking-widest">RestaurantOS</h2>
          <p className="text-[11px] text-slate-400">Enterprise Point of Sale Receipt</p>
          <p className="text-[10px] text-slate-500 mt-1">
            Invoice #{bill._id?.slice(-8) || 'INV-9021'} • {formatDate(bill.createdAt || new Date())} {formatTime(bill.createdAt || new Date())}
          </p>
        </div>

        {/* Status Badge */}
        <div className="flex items-center justify-between p-2.5 bg-slate-950/80 rounded-lg border border-slate-800 font-sans">
          <span className="text-[11px] font-semibold text-slate-400">Payment Status</span>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-extrabold flex items-center gap-1">
            <CheckCircle className="w-3 h-3" /> PAID
          </span>
        </div>

        {/* Itemized Table */}
        <div className="space-y-1.5 pt-1">
          <div className="flex justify-between font-bold text-slate-400 text-[11px] border-b border-slate-800 pb-1">
            <span>ITEM</span>
            <span>QTY</span>
            <span>PRICE</span>
          </div>

          {Array.isArray(bill.items) && bill.items.length > 0 ? (
            bill.items.map((item, idx) => (
              <div key={idx} className="flex justify-between text-slate-300">
                <span className="truncate max-w-[160px]">{item.name}</span>
                <span>x{item.quantity || 1}</span>
                <span>{formatCurrency((item.price || 0) * (item.quantity || 1))}</span>
              </div>
            ))
          ) : (
            <div className="flex justify-between text-slate-300">
              <span>Chef Special Tasting Menu</span>
              <span>x1</span>
              <span>{formatCurrency(grandTotal)}</span>
            </div>
          )}
        </div>

        {/* Totals Calculation */}
        <div className="pt-3 border-t border-dashed border-slate-700 space-y-1 text-right">
          <div className="flex justify-between text-slate-400">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Tax (VAT)</span>
            <span>{formatCurrency(tax)}</span>
          </div>
          <div className="flex justify-between font-black text-sm text-slate-100 pt-1 border-t border-slate-800">
            <span>TOTAL DUE</span>
            <span className="text-emerald-400">{formatCurrency(grandTotal)}</span>
          </div>
        </div>

        {/* Payment Method Details */}
        <div className="pt-3 text-[10px] text-slate-500 text-center font-sans border-t border-slate-800">
          <p className="flex items-center justify-center gap-1">
            <CreditCard className="w-3 h-3 text-brand-400" /> Settled via {bill.paymentMethod || 'Credit Card'}
          </p>
          <p className="mt-1 flex items-center justify-center gap-1 text-slate-600">
            <ShieldCheck className="w-3 h-3" /> Thank you for dining with us!
          </p>
        </div>
      </div>
    </Modal>
  );
};

export default InvoiceCard;

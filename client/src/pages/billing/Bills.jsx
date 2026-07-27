import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import billingService from '../../services/billingService';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import SearchBar from '../../components/restaurant/SearchBar';
import InvoiceCard from '../../components/billing/InvoiceCard';
import LoadingSpinner from '../../components/loaders/LoadingSpinner';
import ErrorState from '../../components/ui/ErrorState';
import EmptyState from '../../components/ui/EmptyState';
import { formatCurrency } from '../../utils/currencyFormatter';
import { formatDate } from '../../utils/dateFormatter';
import { showSuccess, showError } from '../../utils/toast';
import { Receipt, CheckCircle, CreditCard, Eye } from 'lucide-react';

const Bills = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBill, setSelectedBill] = useState(null);
  const queryClient = useQueryClient();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['bills'],
    queryFn: async () => {
      const res = await billingService.getBills();
      return res?.data?.bills || res?.data || [];
    },
  });

  const payMutation = useMutation({
    mutationFn: ({ id, paymentMethod }) => billingService.markAsPaid(id, { paymentMethod }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bills'] });
      showSuccess('Bill payment settled successfully!');
    },
    onError: (error) => {
      showError(error.parsedMessage || 'Failed to process bill payment.');
    },
  });

  const bills = Array.isArray(data) ? data : [];
  const filteredBills = bills.filter(
    (b) =>
      b._id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.paymentMethod?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.paymentStatus?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="py-20 flex justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState
        title="Failed to Load Billing Records"
        description="Could not retrieve point of sale tax invoices."
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-100 flex items-center gap-2">
            <Receipt className="w-6 h-6 text-brand-400" /> Billing & Tax Invoices
          </h1>
          <p className="text-xs text-slate-400 mt-1">Point of sale invoices, payment settlement status, and receipt printing</p>
        </div>

        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search by invoice # or payment status..."
          className="w-full sm:w-72"
        />
      </div>

      {filteredBills.length === 0 ? (
        <Card>
          <EmptyState
            title="No Invoices Found"
            description="Generated bill receipts will be archived here."
            icon={Receipt}
          />
        </Card>
      ) : (
        <Card className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                  <th className="py-3.5 px-4">Invoice #</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Method</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-200">
                {filteredBills.map((bill) => {
                  const isPaid = bill.paymentStatus === 'Paid';
                  return (
                    <tr key={bill._id} className="hover:bg-slate-900/60 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-brand-400">
                        #{bill._id?.slice(-8)}
                      </td>
                      <td className="py-3 px-4 text-slate-400">
                        {formatDate(bill.createdAt || new Date())}
                      </td>
                      <td className="py-3 px-4 font-black text-slate-100">
                        {formatCurrency(bill.finalAmount || bill.totalAmount || 0)}
                      </td>
                      <td className="py-3 px-4 text-slate-400">{bill.paymentMethod || 'Credit Card'}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold inline-flex items-center gap-1 ${
                            isPaid
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                              : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                          }`}
                        >
                          {isPaid ? <CheckCircle className="w-3 h-3" /> : <CreditCard className="w-3 h-3" />}
                          {bill.paymentStatus || 'Unpaid'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-2">
                        {!isPaid && (
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => payMutation.mutate({ id: bill._id, paymentMethod: 'Credit Card' })}
                          >
                            Mark Paid
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          icon={Eye}
                          onClick={() => setSelectedBill(bill)}
                        >
                          Invoice
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Invoice Receipt Modal */}
      <InvoiceCard
        isOpen={Boolean(selectedBill)}
        onClose={() => setSelectedBill(null)}
        bill={selectedBill}
      />
    </div>
  );
};

export default Bills;

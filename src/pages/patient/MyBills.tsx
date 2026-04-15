import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Badge from '../../components/shared/Badge';
import { CreditCard, CheckCircle, Loader2 } from 'lucide-react';
import { Bill } from '../../types/patient.types';
import { formatDate } from '../../utils/formatDate';
import { formatCurrency } from '../../utils/formatCurrency';

const mockBills: Bill[] = [
  {
    id: 'b1',
    patientId: 'me',
    date: '2026-04-15',
    totalAmount: 12500,
    paidAmount: 9000,
    status: 'Pending',
    items: [
      { description: 'Consultation - Cardiology', amount: 1500, quantity: 1 },
      { description: 'ECG Test', amount: 800, quantity: 1 },
      { description: 'Blood Tests (CBC + HbA1c)', amount: 1200, quantity: 1 },
      { description: 'Medication', amount: 3500, quantity: 1 },
      { description: 'Nursing Charges', amount: 5500, quantity: 1 },
    ],
  },
  {
    id: 'b2',
    patientId: 'me',
    date: '2026-03-10',
    totalAmount: 8500,
    paidAmount: 8500,
    status: 'Paid',
    items: [
      { description: 'OPD Consultation', amount: 1000, quantity: 1 },
      { description: 'X-Ray', amount: 700, quantity: 1 },
      { description: 'Medication', amount: 1300, quantity: 1 },
      { description: 'Hospital Charges', amount: 5500, quantity: 1 },
    ],
  },
];

const statusVariant: Record<string, 'stable' | 'warning' | 'critical' | 'info'> = {
  Paid: 'stable',
  Pending: 'warning',
  Overdue: 'critical',
  Insurance: 'info',
};

export default function MyBills() {
  const [payingId, setPayingId] = useState<string | null>(null);
  const [paidIds, setPaidIds] = useState<Set<string>>(new Set());

  const handlePay = async (billId: string) => {
    setPayingId(billId);
    await new Promise((r) => setTimeout(r, 1500));
    setPaidIds((prev) => new Set([...prev, billId]));
    setPayingId(null);
  };

  return (
    <DashboardLayout pageTitle="My Bills">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Billing & Payments</h2>
            <p className="text-sm text-gray-500">View and pay your hospital invoices</p>
          </div>
        </div>

        <div className="space-y-4">
          {mockBills.map((bill) => {
            const isPaid = paidIds.has(bill.id) || bill.status === 'Paid';
            const outstanding = bill.totalAmount - bill.paidAmount;

            return (
              <div key={bill.id} className="bg-white border border-gray-200 rounded-xl shadow-card overflow-hidden">
                <div className="flex items-start justify-between px-5 py-4 border-b border-gray-100">
                  <div>
                    <p className="font-semibold text-gray-900">Invoice #{bill.id.toUpperCase()}</p>
                    <p className="text-sm text-gray-500">{formatDate(bill.date)}</p>
                  </div>
                  <Badge variant={isPaid ? 'stable' : statusVariant[bill.status]}>
                    {isPaid ? 'Paid' : bill.status}
                  </Badge>
                </div>

                {/* Bill items */}
                <div className="divide-y divide-gray-50">
                  {bill.items.map((item, i) => (
                    <div key={i} className="flex items-center justify-between px-5 py-2.5 text-sm">
                      <span className="text-gray-700">{item.description}</span>
                      <span className="font-medium text-gray-900">{formatCurrency(item.amount)}</span>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="px-5 py-4 bg-gray-50 border-t border-gray-100">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">Total Amount</span>
                    <span className="font-bold text-gray-900">{formatCurrency(bill.totalAmount)}</span>
                  </div>
                  {!isPaid && outstanding > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-amber-700 font-medium">Outstanding Balance</span>
                      <span className="font-bold text-amber-700">{formatCurrency(outstanding)}</span>
                    </div>
                  )}

                  {!isPaid && (
                    <button
                      id={`pay-bill-${bill.id}`}
                      onClick={() => handlePay(bill.id)}
                      disabled={!!payingId}
                      className="mt-3 w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                    >
                      {payingId === bill.id ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        `Pay ${formatCurrency(outstanding)}`
                      )}
                    </button>
                  )}

                  {isPaid && (
                    <div className="mt-3 flex items-center gap-2 text-green-700 text-sm font-medium">
                      <CheckCircle className="w-4 h-4" />
                      Payment received — Thank you!
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}

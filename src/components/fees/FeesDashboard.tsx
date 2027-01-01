import { useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  Download,
  Filter,
  Landmark,
  Receipt,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import type { FeeTransaction } from '../../types/campus';
import { ModalShell } from '../ui/ModalShell';
import { SCHOOL_INFO } from '../../data/campusData';

const PAYMENT_METHODS = [
  { id: 'UPI · Google Pay', label: 'UPI (GPay / PhonePe)', icon: Smartphone },
  { id: 'Debit / Credit Card', label: 'Debit or Credit Card', icon: CreditCard },
  { id: 'Net Banking', label: 'Net Banking', icon: Landmark },
];

export function FeesDashboard() {
  const { activeStudent, goBack, payFees, computeTotalDue, showToast } = useCampus();

  const [monthFilter, setMonthFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'due' | 'paid'>('all');

  const [payModalOpen, setPayModalOpen] = useState(false);
  const [payingTargetIds, setPayingTargetIds] = useState<string[] | 'all'>('all');
  const [selectedMethod, setSelectedMethod] = useState(PAYMENT_METHODS[0].id);
  const [useAdvance, setUseAdvance] = useState(true);
  const [receiptItem, setReceiptItem] = useState<FeeTransaction | null>(null);

  const unpaidSum = useMemo(
    () =>
      activeStudent.fees
        .filter((f) => f.status === 'due')
        .reduce((acc, f) => acc + f.amount, 0),
    [activeStudent.fees]
  );

  const totalDue = computeTotalDue(activeStudent);
  const monthlyTotal = activeStudent.monthlyTuition + activeStudent.monthlyBus;

  const monthOptions = useMemo(() => {
    const months = Array.from(new Set(activeStudent.fees.map((f) => f.month)));
    return ['All', ...months];
  }, [activeStudent.fees]);

  const categoryOptions = useMemo(() => {
    const cats = Array.from(new Set(activeStudent.fees.map((f) => f.category)));
    return ['All', ...cats];
  }, [activeStudent.fees]);

  const filteredFees = useMemo(() => {
    return activeStudent.fees.filter((fee) => {
      if (monthFilter !== 'All' && fee.month !== monthFilter) return false;
      if (categoryFilter !== 'All' && fee.category !== categoryFilter) return false;
      if (statusFilter !== 'all' && fee.status !== statusFilter) return false;
      return true;
    });
  }, [activeStudent.fees, categoryFilter, monthFilter, statusFilter]);

  const checkoutGross = useMemo(() => {
    if (payingTargetIds === 'all') return totalDue;
    return activeStudent.fees
      .filter((f) => f.status === 'due' && payingTargetIds.includes(f.id))
      .reduce((sum, f) => sum + f.amount, 0);
  }, [activeStudent.fees, payingTargetIds, totalDue]);

  const creditDeduction = useAdvance
    ? Math.min(activeStudent.advanceCredit, checkoutGross)
    : 0;
  const checkoutPayable = Math.max(0, checkoutGross - creditDeduction);

  const openPayModal = (target: string[] | 'all') => {
    setPayingTargetIds(target);
    setUseAdvance(activeStudent.advanceCredit > 0);
    setPayModalOpen(true);
  };

  const handleConfirmPayment = () => {
    payFees(payingTargetIds, selectedMethod, useAdvance);
    setPayModalOpen(false);
  };

  const handleDownloadReceipt = (item: FeeTransaction) => {
    const lines = [
      `${SCHOOL_INFO.name} — Fee Receipt`,
      `Receipt No: ${item.receiptNo || 'RCP-2027-0001'}`,
      `Student: ${activeStudent.name} (${activeStudent.shortClass}, Roll ${activeStudent.rollNo})`,
      `Date: ${item.date}`,
      `Item: ${item.title} (${item.subtitle})`,
      `Amount Paid: ₹${item.amount.toLocaleString('en-IN')}`,
      `Payment Method: ${item.paymentMethod || 'UPI'}`,
      `Status: PAID`,
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${item.receiptNo || 'receipt'}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${item.receiptNo || 'receipt'}`);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Contextual Header */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={goBack}
            aria-label="Go back"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant transition-colors shrink-0"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="flex flex-col min-w-0">
            <h1 className="font-headline font-semibold text-2xl text-light-on-surface dark:text-dark-on-surface truncate">
              Fees &amp; Payments
            </h1>
            <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              {activeStudent.name} · {activeStudent.shortClass}
            </span>
          </div>
        </div>
      </header>

      {/* Top Grid: Summary + Monthly Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Advance & Due Summary Card */}
        <section
          aria-label="Fee summary"
          className="lg:col-span-7 p-4 sm:p-5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-4"
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline flex flex-col gap-1">
              <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Total Due Amount
              </span>
              <span className="font-headline font-bold text-2xl text-light-on-surface dark:text-dark-on-surface tabular-nums">
                ₹{totalDue.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {totalDue > 0
                  ? `Old ₹${activeStudent.oldBalance} + Unpaid ₹${unpaidSum.toLocaleString('en-IN')}`
                  : 'All dues cleared'}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-light-primary-container dark:bg-dark-primary-container border border-light-primary/20 dark:border-dark-primary/25 flex flex-col gap-1">
              <span className="text-xs text-light-on-primary-container dark:text-dark-on-primary-container">
                Advance Amount
              </span>
              <span className="font-headline font-bold text-2xl text-light-on-primary-container dark:text-dark-on-primary-container tabular-nums">
                ₹{activeStudent.advanceCredit.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-light-on-primary-container dark:text-dark-on-primary-container">
                Available credit
              </span>
            </div>
          </div>

          {totalDue > 0 ? (
            <button
              type="button"
              onClick={() => openPayModal('all')}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-90 active:scale-[0.99] transition-all"
            >
              <Wallet className="w-4 h-4" aria-hidden="true" />
              <span>Pay ₹{totalDue.toLocaleString('en-IN')} Now</span>
            </button>
          ) : (
            <div className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container text-sm font-semibold">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>No Pending Dues</span>
            </div>
          )}
        </section>

        {/* Monthly Fee Info */}
        <section
          aria-label="Monthly fee info"
          className="lg:col-span-5 p-4 sm:p-5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface">
              Monthly Fee Info
            </h2>
            <span className="text-sm font-semibold text-light-on-primary-container dark:text-dark-primary tabular-nums">
              ₹{monthlyTotal.toLocaleString('en-IN')} / mo
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 pt-3 border-t border-light-outline dark:border-dark-outline">
            <div className="flex items-center justify-between p-3 rounded-xl bg-light-background dark:bg-dark-background">
              <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Tuition Fee
              </span>
              <span className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                ₹{activeStudent.monthlyTuition.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-light-background dark:bg-dark-background">
              <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Bus Fee
              </span>
              <span className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                ₹{activeStudent.monthlyBus.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Recent Receipts & Monthly Dues */}
      <section aria-label="Recent receipts and dues" className="flex flex-col gap-3">
        <h2 className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface">
          Recent Receipts &amp; Dues
        </h2>

        <div className="rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden">
          {/* Interactive Filter Bar */}
          <div className="px-3.5 py-3 border-b border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <label className="sr-only" htmlFor="fee-month-filter">
                Filter by month
              </label>
              <select
                id="fee-month-filter"
                value={monthFilter}
                onChange={(e) => setMonthFilter(e.target.value)}
                className="px-3 py-1.5 rounded-full bg-light-surface dark:bg-dark-background border border-light-outline dark:border-dark-outline text-xs font-semibold text-light-on-surface dark:text-dark-on-surface focus:border-light-primary focus:outline-none"
              >
                {monthOptions.map((m) => (
                  <option key={m} value={m}>
                    {m === 'All' ? 'All Months' : m}
                  </option>
                ))}
              </select>

              <label className="sr-only" htmlFor="fee-category-filter">
                Filter by category
              </label>
              <select
                id="fee-category-filter"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-1.5 rounded-full bg-light-surface dark:bg-dark-background border border-light-outline dark:border-dark-outline text-xs font-semibold text-light-on-surface dark:text-dark-on-surface focus:border-light-primary focus:outline-none"
              >
                {categoryOptions.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All Categories' : c}
                  </option>
                ))}
              </select>
            </div>

            <div className="inline-flex items-center gap-1 p-0.5 rounded-full bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline">
              <Filter className="w-3.5 h-3.5 text-light-on-surface-variant ml-2 mr-0.5 hidden sm:block" aria-hidden="true" />
              {(['all', 'due', 'paid'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize transition-colors ${
                    statusFilter === st
                      ? 'bg-light-primary dark:bg-dark-primary text-white dark:text-dark-on-primary'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Transaction Rows */}
          {filteredFees.length === 0 ? (
            <div className="p-8 text-center text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              No transactions match the selected filters.
            </div>
          ) : (
            <div className="divide-y divide-light-outline dark:divide-dark-outline">
              {filteredFees.map((fee) => (
                <article key={fee.id} className="p-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          fee.status === 'due'
                            ? 'bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface'
                            : 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                        }`}
                      >
                        {fee.status === 'due' ? (
                          <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                        ) : (
                          <ArrowDownLeft className="w-5 h-5" aria-hidden="true" />
                        )}
                      </span>
                      <div className="flex flex-col min-w-0">
                        <span className="font-semibold text-sm text-light-on-surface dark:text-dark-on-surface truncate">
                          {fee.title}
                        </span>
                        <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                          {fee.subtitle}
                        </span>
                      </div>
                    </div>
                    <span className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface tabular-nums shrink-0">
                      ₹{fee.amount.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pl-[52px] gap-2">
                    <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {fee.date}
                    </span>
                    {fee.status === 'due' ? (
                      <button
                        type="button"
                        onClick={() => openPayModal([fee.id])}
                        className="text-xs font-semibold text-warning hover:underline whitespace-nowrap"
                      >
                        Due · Pay Now
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setReceiptItem(fee)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-light-on-primary-container dark:text-dark-primary hover:underline whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View Receipt</span>
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Checkout / Pay Fees Modal */}
      <ModalShell
        open={payModalOpen}
        onClose={() => setPayModalOpen(false)}
        title="Confirm Fee Payment"
        subtitle={`${activeStudent.name} · ${activeStudent.shortClass}`}
        icon={<Wallet className="w-5 h-5" />}
      >
        <div className="flex flex-col gap-4">
          <div className="p-3.5 rounded-xl bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Gross Amount
              </span>
              <span className="font-semibold tabular-nums text-light-on-surface dark:text-dark-on-surface">
                ₹{checkoutGross.toLocaleString('en-IN')}
              </span>
            </div>

            {activeStudent.advanceCredit > 0 && (
              <label className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline dark:border-dark-outline cursor-pointer">
                <span className="flex items-center gap-2 text-xs text-light-on-surface dark:text-dark-on-surface">
                  <input
                    type="checkbox"
                    checked={useAdvance}
                    onChange={(e) => setUseAdvance(e.target.checked)}
                    className="rounded border-light-outline text-light-primary focus:ring-light-primary"
                  />
                  Apply advance credit (₹{activeStudent.advanceCredit})
                </span>
                <span className="text-xs font-semibold text-light-on-primary-container dark:text-dark-primary tabular-nums">
                  −₹{creditDeduction.toLocaleString('en-IN')}
                </span>
              </label>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-light-outline dark:border-dark-outline">
              <span className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                Net Payable
              </span>
              <span className="font-headline font-bold text-lg text-light-primary dark:text-dark-primary tabular-nums">
                ₹{checkoutPayable.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Payment Method
            </span>
            {PAYMENT_METHODS.map((pm) => {
              const Icon = pm.icon;
              const active = selectedMethod === pm.id;
              return (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setSelectedMethod(pm.id)}
                  className={`p-3 rounded-xl border flex items-center justify-between text-left transition-colors ${
                    active
                      ? 'bg-light-primary-container dark:bg-dark-primary-container border-light-primary dark:border-dark-primary'
                      : 'bg-light-surface dark:bg-dark-background border-light-outline dark:border-dark-outline hover:border-light-primary'
                  }`}
                >
                  <span className="flex items-center gap-2.5 text-sm font-medium text-light-on-surface dark:text-dark-on-surface">
                    <Icon className="w-4 h-4 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                    {pm.label}
                  </span>
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      active ? 'border-light-primary dark:border-dark-primary' : 'border-light-outline-variant'
                    }`}
                  >
                    {active && <span className="w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary" />}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleConfirmPayment}
            className="w-full py-3.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Complete Payment · ₹{checkoutPayable.toLocaleString('en-IN')}
          </button>
        </div>
      </ModalShell>

      {/* Receipt Preview & Download Modal */}
      <ModalShell
        open={Boolean(receiptItem)}
        onClose={() => setReceiptItem(null)}
        title="Payment Receipt"
        subtitle={receiptItem?.receiptNo || 'Verified Receipt'}
        icon={<Receipt className="w-5 h-5" />}
      >
        {receiptItem && (
          <div className="flex flex-col gap-4">
            <div className="p-4 rounded-xl bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline flex flex-col gap-3">
              <div className="flex items-center justify-between pb-2.5 border-b border-light-outline dark:border-dark-outline">
                <div>
                  <div className="font-headline font-semibold text-sm text-light-on-surface dark:text-dark-on-surface">
                    {SCHOOL_INFO.name}
                  </div>
                  <div className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {SCHOOL_INFO.location}
                  </div>
                </div>
                <span className="text-xs font-semibold text-light-on-primary-container dark:text-dark-primary">
                  PAID
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <div className="text-light-on-surface-variant dark:text-dark-on-surface-variant">Student</div>
                  <div className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {activeStudent.name}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-light-on-surface-variant dark:text-dark-on-surface-variant">Class</div>
                  <div className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {activeStudent.shortClass} · Roll {activeStudent.rollNo}
                  </div>
                </div>
                <div>
                  <div className="text-light-on-surface-variant dark:text-dark-on-surface-variant">Date</div>
                  <div className="font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {receiptItem.date}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-light-on-surface-variant dark:text-dark-on-surface-variant">Method</div>
                  <div className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {receiptItem.paymentMethod || 'UPI'}
                  </div>
                </div>
              </div>

              <div className="pt-2.5 border-t border-light-outline dark:border-dark-outline flex flex-col gap-1.5 text-xs">
                {(receiptItem.breakdown || [{ label: receiptItem.title, amount: receiptItem.amount }]).map(
                  (line) => (
                    <div key={line.label} className="flex items-center justify-between">
                      <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {line.label}
                      </span>
                      <span className="font-medium text-light-on-surface dark:text-dark-on-surface tabular-nums">
                        ₹{line.amount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )
                )}
                <div className="flex items-center justify-between pt-2 border-t border-light-outline dark:border-dark-outline text-sm font-semibold">
                  <span className="text-light-on-surface dark:text-dark-on-surface">Total Paid</span>
                  <span className="font-headline text-light-primary dark:text-dark-primary tabular-nums">
                    ₹{receiptItem.amount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleDownloadReceipt(receiptItem)}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Receipt</span>
            </button>
          </div>
        )}
      </ModalShell>
    </div>
  );
}

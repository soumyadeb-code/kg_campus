import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../data/campus_data.dart';
import '../models/campus_models.dart';
import '../state/campus_controller.dart';
import '../theme/app_theme.dart';
import '../widgets/shared_widgets.dart';

class FeesScreen extends StatefulWidget {
  const FeesScreen({super.key});

  @override
  State<FeesScreen> createState() => _FeesScreenState();
}

class _FeesScreenState extends State<FeesScreen> {
  String _statusFilter = 'All'; // All | Due | Paid
  String _categoryFilter = 'All';
  String _monthFilter = 'All';

  void _openPaySheet(
    BuildContext context, {
    required bool payAll,
    FeeTransaction? singleFee,
  }) {
    final ctrl = context.read<CampusController>();
    final stu = ctrl.activeStudent;
    final gross = payAll ? stu.totalDue : (singleFee?.amount ?? 0);
    if (gross <= 0) {
      showAppToast(context, 'All fees are already cleared!');
      return;
    }

    String method = 'UPI · Google Pay';
    bool useAdvance = stu.advanceCredit > 0;

    showModalBottomSheet<void>(
      context: context,
      showDragHandle: true,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) {
        return StatefulBuilder(
          builder: (ctx, setSheetState) {
            final cs = Theme.of(ctx).colorScheme;
            final tt = Theme.of(ctx).textTheme;
            final creditApplied = useAdvance
                ? (stu.advanceCredit < gross ? stu.advanceCredit : gross)
                : 0;
            final payable = (gross - creditApplied).clamp(0, gross);

            final methods = const [
              ('UPI · Google Pay', Icons.account_balance_wallet_rounded),
              ('UPI · PhonePe', Icons.qr_code_2_rounded),
              ('Credit / Debit Card', Icons.credit_card_rounded),
              ('Net Banking · HDFC', Icons.account_balance_rounded),
            ];

            return SafeArea(
              child: Padding(
                padding: EdgeInsets.fromLTRB(
                  20,
                  0,
                  20,
                  20 + MediaQuery.of(ctx).viewInsets.bottom,
                ),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      payAll ? 'Pay Total Dues' : (singleFee?.title ?? 'Pay Fee'),
                      style: tt.titleMedium,
                    ),
                    const SizedBox(height: 4),
                    Text('${stu.name} · ${stu.shortClass}', style: tt.bodySmall),
                    const SizedBox(height: 16),
                    Container(
                      padding: const EdgeInsets.all(14),
                      decoration: BoxDecoration(
                        color: cs.primaryContainer.withValues(alpha: 0.65),
                        borderRadius: BorderRadius.circular(14),
                        border: Border.all(
                          color: cs.primary.withValues(alpha: 0.25),
                        ),
                      ),
                      child: Column(
                        children: [
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Text('Subtotal', style: tt.bodyMedium),
                              Text(formatRupees(gross), style: tt.titleSmall),
                            ],
                          ),
                          if (creditApplied > 0) ...[
                            const SizedBox(height: 6),
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Text(
                                  'Advance Credit Applied',
                                  style: tt.bodySmall?.copyWith(color: cs.primary),
                                ),
                                Text(
                                  '-${formatRupees(creditApplied)}',
                                  style: tt.titleSmall?.copyWith(color: cs.primary),
                                ),
                              ],
                            ),
                          ],
                          const Padding(
                            padding: EdgeInsets.symmetric(vertical: 8),
                            child: Divider(),
                          ),
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Text('Payable Now', style: tt.titleSmall),
                              Text(
                                formatRupees(payable),
                                style: tt.titleMedium?.copyWith(color: cs.primary),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                    if (stu.advanceCredit > 0) ...[
                      const SizedBox(height: 8),
                      CheckboxListTile(
                        contentPadding: EdgeInsets.zero,
                        controlAffinity: ListTileControlAffinity.leading,
                        value: useAdvance,
                        title: Text(
                          'Use Advance Credit (${formatRupees(stu.advanceCredit)})',
                          style: tt.bodyMedium,
                        ),
                        onChanged: (v) => setSheetState(() => useAdvance = v ?? false),
                      ),
                    ],
                    const SizedBox(height: 10),
                    Text('Select Payment Method', style: tt.titleSmall),
                    const SizedBox(height: 8),
                    ...methods.map((entry) {
                      final isSel = method == entry.$1;
                      return Padding(
                        padding: const EdgeInsets.only(bottom: 8),
                        child: InkWell(
                          borderRadius: BorderRadius.circular(12),
                          onTap: () => setSheetState(() => method = entry.$1),
                          child: Container(
                            padding: const EdgeInsets.symmetric(
                              horizontal: 12,
                              vertical: 11,
                            ),
                            decoration: BoxDecoration(
                              color: isSel ? cs.primaryContainer : cs.surface,
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(
                                color: isSel ? cs.primary : cs.outline,
                              ),
                            ),
                            child: Row(
                              children: [
                                Icon(
                                  entry.$2,
                                  size: 20,
                                  color: isSel ? cs.primary : cs.onSurfaceVariant,
                                ),
                                const SizedBox(width: 10),
                                Expanded(
                                  child: Text(entry.$1, style: tt.bodyMedium),
                                ),
                                if (isSel)
                                  Icon(
                                    Icons.check_circle_rounded,
                                    size: 18,
                                    color: cs.primary,
                                  ),
                              ],
                            ),
                          ),
                        ),
                      );
                    }),
                    const SizedBox(height: 12),
                    SizedBox(
                      width: double.infinity,
                      child: FilledButton(
                        onPressed: () {
                          final receiptNo = ctrl.payFees(
                            payAll: payAll,
                            feeIds: singleFee != null ? [singleFee.id] : const [],
                            method: method,
                            useAdvance: useAdvance,
                          );
                          Navigator.pop(ctx);
                          showAppToast(
                            context,
                            'Payment confirmed · Receipt $receiptNo',
                          );
                        },
                        style: FilledButton.styleFrom(
                          padding: const EdgeInsets.symmetric(vertical: 14),
                          shape: const StadiumBorder(),
                        ),
                        child: Text('Pay ${formatRupees(payable)}'),
                      ),
                    ),
                  ],
                ),
              ),
            );
          },
        );
      },
    );
  }

  void _openReceiptSheet(BuildContext context, FeeTransaction tx) {
    final stu = context.read<CampusController>().activeStudent;
    showModalBottomSheet<void>(
      context: context,
      showDragHandle: true,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) {
        final cs = Theme.of(ctx).colorScheme;
        final tt = Theme.of(ctx).textTheme;
        return SafeArea(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(20, 0, 20, 24),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    CircleAvatar(
                      radius: 22,
                      backgroundColor: cs.primaryContainer,
                      child: Icon(Icons.receipt_long_rounded, color: cs.primary),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text('Official Fee Receipt', style: tt.titleMedium),
                          Text(
                            tx.receiptNo ?? 'Pending Payment',
                            style: tt.bodySmall,
                          ),
                        ],
                      ),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 10,
                        vertical: 4,
                      ),
                      decoration: BoxDecoration(
                        color: tx.isPaid
                            ? AppColors.lightMint
                            : AppColors.warning.withValues(alpha: 0.16),
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: Text(
                        tx.isPaid ? 'PAID' : 'DUE',
                        style: tt.labelMedium?.copyWith(
                          color: tx.isPaid
                              ? AppColors.success
                              : const Color(0xFFB45309),
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: Theme.of(ctx).scaffoldBackgroundColor,
                    borderRadius: BorderRadius.circular(14),
                    border: Border.all(color: cs.outline),
                  ),
                  child: Column(
                    children: [
                      _ReceiptRow(label: 'School', value: SchoolInfo.name),
                      const SizedBox(height: 8),
                      _ReceiptRow(
                        label: 'Student',
                        value: '${stu.name} (${stu.shortClass})',
                      ),
                      const SizedBox(height: 8),
                      _ReceiptRow(label: 'Admission No.', value: stu.admissionNo),
                      const SizedBox(height: 8),
                      _ReceiptRow(label: 'Billing Date', value: tx.date),
                      if (tx.paymentMethod != null) ...[
                        const SizedBox(height: 8),
                        _ReceiptRow(
                          label: 'Paid Via',
                          value: tx.paymentMethod!,
                        ),
                      ],
                      const Padding(
                        padding: EdgeInsets.symmetric(vertical: 10),
                        child: Divider(),
                      ),
                      ...tx.breakdown.map(
                        (item) => Padding(
                          padding: const EdgeInsets.only(bottom: 6),
                          child: _ReceiptRow(
                            label: item.label,
                            value: formatRupees(item.amount),
                          ),
                        ),
                      ),
                      const Padding(
                        padding: EdgeInsets.symmetric(vertical: 8),
                        child: Divider(),
                      ),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Text('Total Amount', style: tt.titleSmall),
                          Text(
                            formatRupees(tx.amount),
                            style: tt.titleMedium?.copyWith(color: cs.primary),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),
                Row(
                  children: [
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: () => Navigator.pop(ctx),
                        icon: const Icon(Icons.close_rounded, size: 18),
                        label: const Text('Close'),
                        style: OutlinedButton.styleFrom(
                          padding: const EdgeInsets.symmetric(vertical: 12),
                          shape: const StadiumBorder(),
                        ),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: FilledButton.icon(
                        onPressed: () {
                          Navigator.pop(ctx);
                          if (tx.isPaid) {
                            showAppToast(
                              context,
                              'Receipt ${tx.receiptNo ?? ''} saved to device',
                            );
                          } else {
                            _openPaySheet(
                              context,
                              payAll: false,
                              singleFee: tx,
                            );
                          }
                        },
                        icon: Icon(
                          tx.isPaid
                              ? Icons.download_rounded
                              : Icons.payments_rounded,
                          size: 18,
                        ),
                        label: Text(tx.isPaid ? 'Download PDF' : 'Pay Now'),
                        style: FilledButton.styleFrom(
                          padding: const EdgeInsets.symmetric(vertical: 12),
                          shape: const StadiumBorder(),
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    final stu = context.watch<CampusController>().activeStudent;
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;

    final categories = <String>{
      'All',
      ...stu.fees.map((f) => f.category),
    }.toList();
    final months = <String>{
      'All',
      ...stu.fees.map((f) => f.month),
    }.toList();

    final filtered = stu.fees.where((f) {
      final matchesStatus = _statusFilter == 'All' ||
          (_statusFilter == 'Due' && !f.isPaid) ||
          (_statusFilter == 'Paid' && f.isPaid);
      final matchesCat =
          _categoryFilter == 'All' || f.category == _categoryFilter;
      final matchesMonth = _monthFilter == 'All' || f.month == _monthFilter;
      return matchesStatus && matchesCat && matchesMonth;
    }).toList();

    return Scaffold(
      appBar: AppBar(
        title: const Text('Fees & Payments'),
      ),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 8, 16, 28),
        children: [
          // Summary Card
          Container(
            padding: const EdgeInsets.all(18),
            decoration: BoxDecoration(
              color: cs.primary,
              borderRadius: BorderRadius.circular(20),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      'Total Due Amount',
                      style: tt.labelMedium?.copyWith(
                        color: cs.onPrimary.withValues(alpha: 0.85),
                      ),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 10,
                        vertical: 4,
                      ),
                      decoration: BoxDecoration(
                        color: Colors.white.withValues(alpha: 0.2),
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: Text(
                        stu.totalDue > 0 ? 'Action Needed' : 'All Cleared',
                        style: tt.labelMedium?.copyWith(color: cs.onPrimary),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 6),
                Text(
                  formatRupees(stu.totalDue),
                  style: tt.displaySmall?.copyWith(color: cs.onPrimary),
                ),
                const SizedBox(height: 14),
                Row(
                  children: [
                    Expanded(
                      child: _SummaryMiniTile(
                        label: 'Previous Balance',
                        value: formatRupees(stu.oldBalance),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: _SummaryMiniTile(
                        label: 'Advance Credit',
                        value: formatRupees(stu.advanceCredit),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 14),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton.icon(
                    onPressed: stu.totalDue > 0
                        ? () => _openPaySheet(context, payAll: true)
                        : null,
                    style: FilledButton.styleFrom(
                      backgroundColor: Colors.white,
                      foregroundColor: AppColors.lightPrimary,
                      disabledBackgroundColor: Colors.white.withValues(alpha: 0.5),
                      padding: const EdgeInsets.symmetric(vertical: 13),
                      shape: const StadiumBorder(),
                    ),
                    icon: const Icon(Icons.lock_rounded, size: 18),
                    label: Text(
                      stu.totalDue > 0
                          ? 'Pay Now · ${formatRupees(stu.totalDue)}'
                          : 'No Dues Pending',
                    ),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 14),

          // Monthly Fee Breakdown Card
          Card(
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Row(
                children: [
                  CircleAvatar(
                    radius: 20,
                    backgroundColor: cs.primaryContainer,
                    child: Icon(Icons.calendar_month_rounded, color: cs.primary),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('Monthly Fee Structure', style: tt.titleSmall),
                        const SizedBox(height: 2),
                        Text(
                          'Tuition ${formatRupees(stu.monthlyTuition)} + Bus ${formatRupees(stu.monthlyBus)}',
                          style: tt.bodySmall,
                        ),
                      ],
                    ),
                  ),
                  Text(
                    formatRupees(stu.monthlyTuition + stu.monthlyBus),
                    style: tt.titleMedium?.copyWith(color: cs.primary),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 18),

          // Filters Header
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text('Transactions', style: tt.titleMedium),
              Text('${filtered.length} records', style: tt.bodySmall),
            ],
          ),
          const SizedBox(height: 10),

          // Status chips
          Wrap(
            spacing: 8,
            children: ['All', 'Due', 'Paid'].map((status) {
              final selected = _statusFilter == status;
              return ChoiceChip(
                label: Text(status),
                selected: selected,
                onSelected: (_) => setState(() => _statusFilter = status),
              );
            }).toList(),
          ),
          const SizedBox(height: 10),

          // Category & Month dropdown filters
          Row(
            children: [
              Expanded(
                child: DropdownButtonFormField<String>(
                  value:
                      categories.contains(_categoryFilter) ? _categoryFilter : 'All',
                  isExpanded: true,
                  decoration: const InputDecoration(
                    labelText: 'Category',
                    isDense: true,
                  ),
                  items: categories
                      .map((c) => DropdownMenuItem(value: c, child: Text(c)))
                      .toList(),
                  onChanged: (v) => setState(() => _categoryFilter = v ?? 'All'),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: DropdownButtonFormField<String>(
                  value: months.contains(_monthFilter) ? _monthFilter : 'All',
                  isExpanded: true,
                  decoration: const InputDecoration(
                    labelText: 'Month',
                    isDense: true,
                  ),
                  items: months
                      .map(
                        (m) => DropdownMenuItem(
                          value: m,
                          child: Text(m, overflow: TextOverflow.ellipsis),
                        ),
                      )
                      .toList(),
                  onChanged: (v) => setState(() => _monthFilter = v ?? 'All'),
                ),
              ),
            ],
          ),
          const SizedBox(height: 14),

          if (filtered.isEmpty)
            Card(
              child: Padding(
                padding: const EdgeInsets.all(24),
                child: Column(
                  children: [
                    Icon(
                      Icons.receipt_outlined,
                      size: 36,
                      color: cs.onSurfaceVariant,
                    ),
                    const SizedBox(height: 8),
                    Text('No matching transactions', style: tt.titleSmall),
                    const SizedBox(height: 4),
                    Text(
                      'Try clearing one of the filters above.',
                      style: tt.bodySmall,
                    ),
                  ],
                ),
              ),
            )
          else
            ...filtered.map((tx) {
              return Padding(
                padding: const EdgeInsets.only(bottom: 10),
                child: Card(
                  child: InkWell(
                    borderRadius: BorderRadius.circular(16),
                    onTap: () => _openReceiptSheet(context, tx),
                    child: Padding(
                      padding: const EdgeInsets.all(14),
                      child: Row(
                        children: [
                          CircleAvatar(
                            radius: 21,
                            backgroundColor: tx.isPaid
                                ? cs.primaryContainer
                                : AppColors.warning.withValues(alpha: 0.16),
                            child: Icon(
                              tx.isPaid
                                  ? Icons.check_circle_rounded
                                  : Icons.schedule_rounded,
                              color: tx.isPaid
                                  ? cs.primary
                                  : const Color(0xFFB45309),
                            ),
                          ),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(tx.title, style: tt.titleSmall),
                                const SizedBox(height: 2),
                                Text(tx.subtitle, style: tt.bodySmall),
                                const SizedBox(height: 4),
                                Text(
                                  '${tx.category} · ${tx.date}',
                                  style: tt.bodySmall?.copyWith(fontSize: 11),
                                ),
                              ],
                            ),
                          ),
                          const SizedBox(width: 8),
                          Column(
                            crossAxisAlignment: CrossAxisAlignment.end,
                            children: [
                              Text(formatRupees(tx.amount), style: tt.titleSmall),
                              const SizedBox(height: 4),
                              Text(
                                tx.isPaid ? 'Receipt' : 'Pay',
                                style: tt.labelMedium?.copyWith(
                                  color: tx.isPaid
                                      ? cs.primary
                                      : const Color(0xFFB45309),
                                ),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
              );
            }),
        ],
      ),
    );
  }
}

class _SummaryMiniTile extends StatelessWidget {
  final String label;
  final String value;

  const _SummaryMiniTile({required this.label, required this.value});

  @override
  Widget build(BuildContext context) {
    final tt = Theme.of(context).textTheme;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.15),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            label,
            style: tt.bodySmall?.copyWith(
              color: Colors.white.withValues(alpha: 0.85),
              fontSize: 11,
            ),
          ),
          const SizedBox(height: 2),
          Text(
            value,
            style: tt.titleSmall?.copyWith(color: Colors.white),
          ),
        ],
      ),
    );
  }
}

class _ReceiptRow extends StatelessWidget {
  final String label;
  final String value;

  const _ReceiptRow({required this.label, required this.value});

  @override
  Widget build(BuildContext context) {
    final tt = Theme.of(context).textTheme;
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text(label, style: tt.bodySmall),
        Flexible(
          child: Text(
            value,
            textAlign: TextAlign.right,
            style: tt.labelMedium,
          ),
        ),
      ],
    );
  }
}

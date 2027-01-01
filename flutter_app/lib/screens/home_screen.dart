import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:provider/provider.dart';
import '../models/campus_models.dart';
import '../state/campus_controller.dart';
import '../theme/app_theme.dart';
import '../widgets/shared_widgets.dart';
import 'academics_screen.dart';
import 'attendance_screen.dart';
import 'fees_screen.dart';
import 'notices_screen.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final ctrl = context.watch<CampusController>();
    final stu = ctrl.activeStudent;
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;

    return SafeArea(
      child: ListView(
        padding: const EdgeInsets.fromLTRB(16, 16, 16, 24),
        children: [
          // Header
          Row(
            children: [
              GestureDetector(
                onTap: () => ctrl.setTabIndex(3),
                child: CircleAvatar(
                  radius: 24,
                  backgroundImage: AssetImage(stu.avatarAsset),
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Good Morning, Parent', style: tt.bodySmall),
                    InkWell(
                      borderRadius: BorderRadius.circular(6),
                      onTap: () => showChildSwitcherSheet(context),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Flexible(
                            child: Text(
                              stu.name,
                              style: tt.titleMedium,
                              overflow: TextOverflow.ellipsis,
                            ),
                          ),
                          const SizedBox(width: 2),
                          Icon(
                            Icons.expand_more_rounded,
                            size: 18,
                            color: cs.onSurfaceVariant,
                          ),
                        ],
                      ),
                    ),
                    Text(
                      '${stu.shortClass} · ${stu.schoolName}',
                      style: tt.bodySmall?.copyWith(color: cs.primary),
                      overflow: TextOverflow.ellipsis,
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              Stack(
                clipBehavior: Clip.none,
                children: [
                  IconButton.outlined(
                    onPressed: () => Navigator.push(
                      context,
                      MaterialPageRoute(builder: (_) => const NoticesScreen()),
                    ),
                    icon: const Icon(Icons.notifications_outlined),
                  ),
                  if (ctrl.unreadNoticeCount > 0)
                    Positioned(
                      top: -2,
                      right: -2,
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                        decoration: BoxDecoration(
                          color: AppColors.error,
                          borderRadius: BorderRadius.circular(99),
                          border: Border.all(
                            color: Theme.of(context).scaffoldBackgroundColor,
                            width: 2,
                          ),
                        ),
                        child: Text(
                          '${ctrl.unreadNoticeCount}',
                          style: const TextStyle(
                            color: Colors.white,
                            fontSize: 10,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ),
                    ),
                ],
              ),
            ],
          ),
          const SizedBox(height: 18),

          // Today's School & Transport Schedule
          InkWell(
            borderRadius: BorderRadius.circular(14),
            onTap: () => _showTransportSheet(context, stu),
            child: Card(
              child: Padding(
                padding: const EdgeInsets.all(14),
                child: Row(
                  children: [
                    Icon(Icons.schedule_rounded, color: cs.primary),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(stu.transport.schoolHours, style: tt.titleMedium),
                          Text(
                            'Pickup ${stu.transport.pickupTime} · Drop ${stu.transport.dropTime}',
                            style: tt.bodySmall,
                          ),
                        ],
                      ),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                      decoration: BoxDecoration(
                        color: cs.primaryContainer,
                        borderRadius: BorderRadius.circular(99),
                      ),
                      child: Text(
                        stu.transport.mode,
                        style: tt.labelMedium?.copyWith(color: cs.onPrimaryContainer),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
          const SizedBox(height: 16),

          // Class Position, Points & Share Hero Card
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: cs.primary,
              borderRadius: BorderRadius.circular(18),
            ),
            child: Row(
              children: [
                CircleAvatar(
                  radius: 24,
                  backgroundColor: Colors.white.withValues(alpha: 0.2),
                  child: Icon(Icons.emoji_events_rounded, size: 28, color: cs.onPrimary),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Wrap(
                        spacing: 8,
                        crossAxisAlignment: WrapCrossAlignment.center,
                        children: [
                          Text(
                            'Position #${stu.position}',
                            style: tt.titleMedium?.copyWith(color: cs.onPrimary),
                          ),
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                            decoration: BoxDecoration(
                              color: cs.surface,
                              borderRadius: BorderRadius.circular(99),
                            ),
                            child: Text(
                              '${stu.points} pts',
                              style: tt.labelMedium?.copyWith(color: cs.primary),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 2),
                      Text(
                        '${stu.shortClass} · ${stu.achieverLabel}',
                        style: tt.bodySmall?.copyWith(color: cs.onPrimary),
                      ),
                    ],
                  ),
                ),
                FilledButton.icon(
                  onPressed: () => _showSharePosterSheet(context, stu),
                  icon: Icon(Icons.share_rounded, size: 16, color: cs.primary),
                  label: Text('Share', style: TextStyle(color: cs.primary, fontSize: 12)),
                  style: FilledButton.styleFrom(
                    backgroundColor: cs.surface,
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                    shape: const StadiumBorder(),
                    elevation: 0,
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),

          // Daily Overview (2-Column)
          Row(
            children: [
              Expanded(
                child: InkWell(
                  borderRadius: BorderRadius.circular(16),
                  onTap: () => Navigator.push(
                    context,
                    MaterialPageRoute(builder: (_) => const AttendanceScreen()),
                  ),
                  child: Card(
                    child: Padding(
                      padding: const EdgeInsets.all(14),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Container(
                                width: 36,
                                height: 36,
                                decoration: BoxDecoration(
                                  color: cs.primaryContainer,
                                  borderRadius: BorderRadius.circular(10),
                                ),
                                child: Icon(Icons.event_available_rounded, size: 20, color: cs.onPrimaryContainer),
                              ),
                              Text(
                                stu.attendanceStatus,
                                style: tt.labelMedium?.copyWith(color: cs.primary),
                              ),
                            ],
                          ),
                          const SizedBox(height: 12),
                          Text('Attendance', style: tt.bodySmall),
                          Text(stu.attendanceTime, style: tt.titleMedium),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: InkWell(
                  borderRadius: BorderRadius.circular(16),
                  onTap: () => Navigator.push(
                    context,
                    MaterialPageRoute(builder: (_) => const FeesScreen()),
                  ),
                  child: Card(
                    child: Padding(
                      padding: const EdgeInsets.all(14),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Container(
                                width: 36,
                                height: 36,
                                decoration: BoxDecoration(
                                  color: cs.primaryContainer,
                                  borderRadius: BorderRadius.circular(10),
                                ),
                                child: Icon(Icons.account_balance_wallet_rounded, size: 20, color: cs.onPrimaryContainer),
                              ),
                              Text(
                                stu.totalDue > 0 ? 'Due Soon' : 'Paid',
                                style: tt.labelMedium?.copyWith(
                                  color: stu.totalDue > 0 ? AppColors.warning : cs.primary,
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 12),
                          Text('Pending Fees', style: tt.bodySmall),
                          Text(formatRupees(stu.totalDue), style: tt.titleMedium),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 20),

          // Quick Access
          Text('Quick Access', style: tt.titleMedium),
          const SizedBox(height: 10),
          Row(
            children: [
              _QuickTile(
                icon: Icons.calendar_month_rounded,
                label: 'Attendance',
                onTap: () => Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => const AttendanceScreen()),
                ),
              ),
              const SizedBox(width: 10),
              _QuickTile(
                icon: Icons.account_balance_wallet_rounded,
                label: 'Fees',
                onTap: () => Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => const FeesScreen()),
                ),
              ),
              const SizedBox(width: 10),
              _QuickTile(
                icon: Icons.directions_bus_rounded,
                label: 'Transport',
                onTap: () => _showTransportSheet(context, stu),
              ),
              const SizedBox(width: 10),
              _QuickTile(
                icon: Icons.sports_esports_rounded,
                label: 'Games',
                onTap: () => ctrl.setTabIndex(2),
              ),
            ],
          ),
          const SizedBox(height: 20),

          // Today's Classes
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text("Today's Classes", style: tt.titleMedium),
                      TextButton(
                        onPressed: () => Navigator.push(
                          context,
                          MaterialPageRoute(builder: (_) => const TimetableScreen()),
                        ),
                        child: const Text('Full Routine'),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  ...stu.todayClasses.map((p) {
                    return Padding(
                      padding: const EdgeInsets.only(bottom: 10),
                      child: Container(
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color: p.active
                              ? cs.primaryContainer
                              : Theme.of(context).scaffoldBackgroundColor,
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: Row(
                          children: [
                            Container(
                              width: 36,
                              height: 36,
                              decoration: BoxDecoration(
                                color: cs.surface,
                                borderRadius: BorderRadius.circular(10),
                                border: p.active ? null : Border.all(color: cs.outline),
                              ),
                              child: Icon(
                                subjectIconData(p.iconKey),
                                size: 18,
                                color: cs.primary,
                              ),
                            ),
                            const SizedBox(width: 10),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(p.subject, style: tt.titleSmall),
                                  Text(p.teacher, style: tt.bodySmall),
                                ],
                              ),
                            ),
                            Text(
                              p.time,
                              style: tt.labelMedium?.copyWith(
                                color: p.active ? cs.onPrimaryContainer : cs.onSurfaceVariant,
                              ),
                            ),
                          ],
                        ),
                      ),
                    );
                  }),
                ],
              ),
            ),
          ),
          const SizedBox(height: 20),

          // Latest Updates
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text('Latest Updates', style: tt.titleMedium),
              TextButton(
                onPressed: () => Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => const NoticesScreen()),
                ),
                child: const Text('View all'),
              ),
            ],
          ),
          Card(
            child: ListTile(
              onTap: () => Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => const NoticesScreen()),
              ),
              leading: Icon(Icons.campaign_rounded, color: cs.primary),
              title: Text('Annual Sports Day Registration', style: tt.titleSmall),
              subtitle: Text('Event · 24 Jan 2027', style: tt.bodySmall),
              trailing: const Icon(Icons.chevron_right_rounded),
            ),
          ),
        ],
      ),
    );
  }

  void _showTransportSheet(BuildContext context, StudentProfile stu) {
    bool showStops = false;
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
            return SafeArea(
              child: SingleChildScrollView(
                padding: const EdgeInsets.fromLTRB(20, 0, 20, 20),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Transport Details', style: tt.titleMedium),
                    Text(stu.transport.busRoute, style: tt.bodySmall),
                    const SizedBox(height: 14),
                    Card(
                      child: ListTile(
                        leading: CircleAvatar(
                          backgroundColor: cs.primaryContainer,
                          child: Icon(Icons.person_rounded, color: cs.onPrimaryContainer),
                        ),
                        title: Text(stu.transport.driverName, style: tt.titleSmall),
                        subtitle: Text(stu.transport.driverPhone, style: tt.bodySmall),
                        trailing: FilledButton.icon(
                          onPressed: () => showAppToast(
                            context,
                            'Calling ${stu.transport.driverName}...',
                          ),
                          icon: const Icon(Icons.call_rounded, size: 16),
                          label: const Text('Call'),
                          style: FilledButton.styleFrom(
                            shape: const StadiumBorder(),
                            padding: const EdgeInsets.symmetric(horizontal: 12),
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(height: 12),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text('Live Route View', style: tt.labelLarge),
                        Text(
                          '${stu.transport.etaMinutes} min away',
                          style: tt.labelMedium?.copyWith(color: cs.primary),
                        ),
                      ],
                    ),
                    const SizedBox(height: 8),
                    ClipRRect(
                      borderRadius: BorderRadius.circular(14),
                      child: SizedBox(
                        width: double.infinity,
                        height: 148,
                        child: CustomPaint(painter: RouteMapPainter()),
                      ),
                    ),
                    const SizedBox(height: 8),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(stu.transport.distanceLabel, style: tt.bodySmall),
                        Text(
                          'ETA ${stu.transport.pickupTime}',
                          style: tt.labelMedium?.copyWith(color: cs.primary),
                        ),
                      ],
                    ),
                    if (showStops) ...[
                      const SizedBox(height: 12),
                      const Divider(),
                      ...stu.transport.stops.asMap().entries.map((entry) {
                        final stop = entry.value;
                        return ListTile(
                          dense: true,
                          contentPadding: EdgeInsets.zero,
                          leading: CircleAvatar(
                            radius: 13,
                            backgroundColor: stop.status == 'next'
                                ? cs.primary
                                : cs.primaryContainer,
                            child: Text(
                              '${entry.key + 1}',
                              style: TextStyle(
                                fontSize: 11,
                                fontWeight: FontWeight.w600,
                                color: stop.status == 'next'
                                    ? cs.onPrimary
                                    : cs.onPrimaryContainer,
                              ),
                            ),
                          ),
                          title: Text(stop.name, style: tt.labelLarge),
                          subtitle: Text(stop.distance, style: tt.bodySmall),
                          trailing: Text(stop.eta, style: tt.labelMedium),
                        );
                      }),
                    ],
                    const SizedBox(height: 14),
                    SizedBox(
                      width: double.infinity,
                      child: FilledButton.tonal(
                        onPressed: () => setSheetState(() => showStops = !showStops),
                        child: Text(showStops ? 'Hide Route Stops' : 'View Full Route & Stops'),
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

  void _showSharePosterSheet(BuildContext context, StudentProfile stu) {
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
              children: [
                Text('Achievement Poster', style: tt.titleMedium),
                const SizedBox(height: 14),
                Container(
                  width: double.infinity,
                  padding: const EdgeInsets.all(20),
                  decoration: BoxDecoration(
                    color: cs.primaryContainer,
                    borderRadius: BorderRadius.circular(18),
                    border: Border.all(color: cs.primary.withValues(alpha: 0.3)),
                  ),
                  child: Column(
                    children: [
                      Text(
                        '${stu.schoolName} · KG Campus',
                        style: tt.labelMedium?.copyWith(color: cs.onPrimaryContainer),
                      ),
                      const SizedBox(height: 12),
                      CircleAvatar(
                        radius: 34,
                        backgroundColor: cs.primary,
                        child: CircleAvatar(
                          radius: 31,
                          backgroundImage: AssetImage(stu.avatarAsset),
                        ),
                      ),
                      const SizedBox(height: 10),
                      Text(stu.name, style: tt.titleMedium),
                      Text(
                        '${stu.shortClass} · ${stu.achieverLabel}',
                        style: tt.bodySmall?.copyWith(color: cs.onPrimaryContainer),
                      ),
                      const SizedBox(height: 14),
                      Row(
                        children: [
                          _PosterStat(label: 'Class Rank', value: '#${stu.position}'),
                          const SizedBox(width: 8),
                          _PosterStat(label: 'Points', value: '${stu.points}'),
                          const SizedBox(width: 8),
                          _PosterStat(label: 'Badges', value: '${stu.badges}'),
                        ],
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),
                Row(
                  children: [
                    Expanded(
                      child: FilledButton.icon(
                        onPressed: () {
                          Navigator.pop(ctx);
                          showAppToast(context, 'Ready to share on WhatsApp!');
                        },
                        icon: const Icon(Icons.chat_rounded, size: 16),
                        label: const Text('WhatsApp'),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: () {
                          Clipboard.setData(
                            ClipboardData(
                              text:
                                  '${stu.name} is Position #${stu.position} with ${stu.points} pts at ${stu.schoolName}!',
                            ),
                          );
                          Navigator.pop(ctx);
                          showAppToast(context, 'Achievement link copied!');
                        },
                        icon: const Icon(Icons.copy_rounded, size: 16),
                        label: const Text('Copy'),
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
}

class _QuickTile extends StatelessWidget {
  final IconData icon;
  final String label;
  final VoidCallback onTap;

  const _QuickTile({
    required this.icon,
    required this.label,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;
    return Expanded(
      child: InkWell(
        borderRadius: BorderRadius.circular(14),
        onTap: onTap,
        child: Card(
          child: Padding(
            padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 4),
            child: Column(
              children: [
                Container(
                  width: 44,
                  height: 44,
                  decoration: BoxDecoration(
                    color: cs.primaryContainer,
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Icon(icon, color: cs.onPrimaryContainer, size: 22),
                ),
                const SizedBox(height: 6),
                Text(
                  label,
                  style: tt.labelMedium,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _PosterStat extends StatelessWidget {
  final String label;
  final String value;

  const _PosterStat({required this.label, required this.value});

  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;
    return Expanded(
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 10),
        decoration: BoxDecoration(
          color: cs.surface,
          borderRadius: BorderRadius.circular(12),
        ),
        child: Column(
          children: [
            Text(value, style: tt.titleMedium),
            Text(label, style: tt.bodySmall),
          ],
        ),
      ),
    );
  }
}

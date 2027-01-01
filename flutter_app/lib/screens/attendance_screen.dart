import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../models/campus_models.dart';
import '../state/campus_controller.dart';
import '../theme/app_theme.dart';

class AttendanceScreen extends StatefulWidget {
  const AttendanceScreen({super.key});

  @override
  State<AttendanceScreen> createState() => _AttendanceScreenState();
}

class _AttendanceScreenState extends State<AttendanceScreen> {
  int _selectedDayNum = 1;

  Color _statusBg(String status, ColorScheme cs) {
    switch (status) {
      case 'present':
        return AppColors.lightMint;
      case 'absent':
        return AppColors.error.withValues(alpha: 0.14);
      case 'holiday':
        return AppColors.warning.withValues(alpha: 0.18);
      case 'weekend':
        return cs.surfaceContainerHighest;
      default:
        return cs.surface;
    }
  }

  Color _statusFg(String status, ColorScheme cs) {
    switch (status) {
      case 'present':
        return AppColors.success;
      case 'absent':
        return AppColors.error;
      case 'holiday':
        return const Color(0xFFB45309);
      case 'weekend':
        return cs.onSurfaceVariant;
      default:
        return cs.onSurface;
    }
  }

  String _statusLabel(String status) {
    switch (status) {
      case 'present':
        return 'Present';
      case 'absent':
        return 'Absent / Leave';
      case 'holiday':
        return 'School Holiday';
      case 'weekend':
        return 'Sunday';
      default:
        return 'Upcoming School Day';
    }
  }

  @override
  Widget build(BuildContext context) {
    final stu = context.watch<CampusController>().activeStudent;
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;

    final days = stu.attendanceCalendar;
    final holidaysCount = days.where((d) => d.status == 'holiday').length;
    final selectedDay = days.firstWhere(
      (d) => d.dayNum == _selectedDayNum,
      orElse: () => days.first,
    );

    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const leadingBlanks = 5; // Jan 1, 2027 is Friday

    return Scaffold(
      appBar: AppBar(title: const Text('Attendance')),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 8, 16, 28),
        children: [
          // Summary Row
          Row(
            children: [
              Expanded(
                child: _AttendanceStatCard(
                  label: 'Today',
                  value: stu.attendanceStatus,
                  sub: stu.attendanceTime,
                  color: AppColors.success,
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: _AttendanceStatCard(
                  label: 'Session Rate',
                  value: '${stu.attendanceRate}%',
                  sub: stu.shortClass,
                  color: cs.primary,
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: _AttendanceStatCard(
                  label: 'Holidays',
                  value: '$holidaysCount',
                  sub: 'Jan 2027',
                  color: const Color(0xFFB45309),
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),

          // Calendar Card
          Card(
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text('January 2027', style: tt.titleMedium),
                      Text(stu.name, style: tt.bodySmall),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: weekdays
                        .map(
                          (w) => Expanded(
                            child: Center(
                              child: Text(
                                w,
                                style: tt.labelMedium?.copyWith(
                                  color: cs.onSurfaceVariant,
                                  fontSize: 11,
                                ),
                              ),
                            ),
                          ),
                        )
                        .toList(),
                  ),
                  const SizedBox(height: 8),
                  GridView.builder(
                    shrinkWrap: true,
                    physics: const NeverScrollableScrollPhysics(),
                    itemCount: leadingBlanks + days.length,
                    gridDelegate:
                        const SliverGridDelegateWithFixedCrossAxisCount(
                      crossAxisCount: 7,
                      mainAxisSpacing: 6,
                      crossAxisSpacing: 6,
                    ),
                    itemBuilder: (context, index) {
                      if (index < leadingBlanks) {
                        return const SizedBox.shrink();
                      }
                      final AttendanceDay day = days[index - leadingBlanks];
                      final isSelected = day.dayNum == _selectedDayNum;
                      final bg = _statusBg(day.status, cs);
                      final fg = _statusFg(day.status, cs);

                      return InkWell(
                        borderRadius: BorderRadius.circular(10),
                        onTap: () =>
                            setState(() => _selectedDayNum = day.dayNum),
                        child: Container(
                          decoration: BoxDecoration(
                            color: bg,
                            borderRadius: BorderRadius.circular(10),
                            border: Border.all(
                              color: isSelected
                                  ? cs.primary
                                  : cs.outline.withValues(alpha: 0.7),
                              width: isSelected ? 2 : 1,
                            ),
                          ),
                          alignment: Alignment.center,
                          child: Text(
                            '${day.dayNum}',
                            style: tt.labelMedium?.copyWith(
                              color: fg,
                              fontWeight: isSelected
                                  ? FontWeight.w700
                                  : FontWeight.w600,
                            ),
                          ),
                        ),
                      );
                    },
                  ),
                  const SizedBox(height: 14),
                  Wrap(
                    spacing: 12,
                    runSpacing: 6,
                    children: [
                      const _DotLegend(
                        color: AppColors.success,
                        label: 'Present',
                      ),
                      const _DotLegend(color: AppColors.error, label: 'Absent'),
                      const _DotLegend(
                        color: AppColors.warning,
                        label: 'Holiday',
                      ),
                      _DotLegend(
                        color: cs.onSurfaceVariant,
                        label: 'Sunday',
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 14),

          // Day Detail Card
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Row(
                children: [
                  CircleAvatar(
                    radius: 22,
                    backgroundColor: _statusBg(selectedDay.status, cs),
                    child: Icon(
                      selectedDay.status == 'present'
                          ? Icons.check_circle_rounded
                          : selectedDay.status == 'absent'
                              ? Icons.event_busy_rounded
                              : selectedDay.status == 'holiday'
                                  ? Icons.celebration_rounded
                                  : Icons.calendar_today_rounded,
                      color: _statusFg(selectedDay.status, cs),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(selectedDay.date, style: tt.titleSmall),
                        const SizedBox(height: 2),
                        Text(
                          _statusLabel(selectedDay.status),
                          style: tt.bodyMedium?.copyWith(
                            color: _statusFg(selectedDay.status, cs),
                          ),
                        ),
                        if (selectedDay.checkIn != null ||
                            selectedDay.note != null) ...[
                          const SizedBox(height: 4),
                          Text(
                            [
                              if (selectedDay.checkIn != null)
                                'In: ${selectedDay.checkIn}',
                              if (selectedDay.note != null) selectedDay.note!,
                            ].join(' · '),
                            style: tt.bodySmall,
                          ),
                        ],
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _AttendanceStatCard extends StatelessWidget {
  final String label;
  final String value;
  final String sub;
  final Color color;

  const _AttendanceStatCard({
    required this.label,
    required this.value,
    required this.sub,
    required this.color,
  });

  @override
  Widget build(BuildContext context) {
    final tt = Theme.of(context).textTheme;
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(label, style: tt.bodySmall?.copyWith(fontSize: 11)),
            const SizedBox(height: 4),
            Text(
              value,
              style: tt.titleMedium?.copyWith(color: color),
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
            ),
            const SizedBox(height: 2),
            Text(
              sub,
              style: tt.bodySmall?.copyWith(fontSize: 11),
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
            ),
          ],
        ),
      ),
    );
  }
}

class _DotLegend extends StatelessWidget {
  final Color color;
  final String label;

  const _DotLegend({required this.color, required this.label});

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Container(
          width: 8,
          height: 8,
          decoration: BoxDecoration(color: color, shape: BoxShape.circle),
        ),
        const SizedBox(width: 5),
        Text(label, style: Theme.of(context).textTheme.bodySmall),
      ],
    );
  }
}

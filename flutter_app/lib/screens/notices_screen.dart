import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../models/campus_models.dart';
import '../state/campus_controller.dart';
import '../theme/app_theme.dart';
import 'academics_screen.dart';
import 'fees_screen.dart';

class NoticesScreen extends StatefulWidget {
  const NoticesScreen({super.key});

  @override
  State<NoticesScreen> createState() => _NoticesScreenState();
}

class _NoticesScreenState extends State<NoticesScreen> {
  NoticeCategory? _filter;

  @override
  Widget build(BuildContext context) {
    final ctrl = context.watch<CampusController>();
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;

    final filtered = _filter == null
        ? ctrl.notices
        : ctrl.notices.where((n) => n.category == _filter).toList();

    final grouped = <String, List<NoticeItem>>{};
    for (final n in filtered) {
      grouped.putIfAbsent(n.dateGroup, () => []).add(n);
    }

    return Scaffold(
      appBar: AppBar(
        title: Row(
          children: [
            const Text('Notices'),
            if (ctrl.unreadNoticeCount > 0) ...[
              const SizedBox(width: 8),
              Text(
                '${ctrl.unreadNoticeCount} New',
                style: tt.labelMedium?.copyWith(color: AppColors.error),
              ),
            ],
          ],
        ),
        actions: [
          TextButton(
            onPressed: ctrl.unreadNoticeCount > 0 ? ctrl.markAllNoticesRead : null,
            child: const Text('Mark Read'),
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
        children: [
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: [
                _FilterChip(
                  label: 'All',
                  selected: _filter == null,
                  onTap: () => setState(() => _filter = null),
                ),
                _FilterChip(
                  label: 'Homework',
                  selected: _filter == NoticeCategory.homework,
                  onTap: () => setState(() => _filter = NoticeCategory.homework),
                ),
                _FilterChip(
                  label: 'Topic Cover',
                  selected: _filter == NoticeCategory.topic,
                  onTap: () => setState(() => _filter = NoticeCategory.topic),
                ),
                _FilterChip(
                  label: 'Bills',
                  selected: _filter == NoticeCategory.bills,
                  onTap: () => setState(() => _filter = NoticeCategory.bills),
                ),
                _FilterChip(
                  label: 'Circulars',
                  selected: _filter == NoticeCategory.circular,
                  onTap: () => setState(() => _filter = NoticeCategory.circular),
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),
          ...grouped.entries.map((entry) {
            return Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(entry.key, style: tt.titleMedium),
                    Text('${entry.value.length} Updates', style: tt.bodySmall),
                  ],
                ),
                const SizedBox(height: 10),
                ...entry.value.map((n) {
                  final toneColor = n.badgeTone == 'error'
                      ? AppColors.error
                      : n.badgeTone == 'warning'
                          ? AppColors.warning
                          : cs.primary;
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 10),
                    child: InkWell(
                      borderRadius: BorderRadius.circular(16),
                      onTap: () {
                        ctrl.markNoticeRead(n.id);
                        if (n.targetRoute == 'homework') {
                          Navigator.push(context, MaterialPageRoute(builder: (_) => const HomeworkScreen()));
                        } else if (n.targetRoute == 'topics') {
                          Navigator.push(context, MaterialPageRoute(builder: (_) => const TopicsScreen()));
                        } else if (n.targetRoute == 'fees') {
                          Navigator.push(context, MaterialPageRoute(builder: (_) => const FeesScreen()));
                        } else {
                          showDialog<void>(
                            context: context,
                            builder: (dCtx) => AlertDialog(
                              title: Text(n.title),
                              content: Text(n.fullText ?? n.summary),
                              actions: [
                                TextButton(
                                  onPressed: () => Navigator.pop(dCtx),
                                  child: const Text('Close'),
                                ),
                              ],
                            ),
                          );
                        }
                      },
                      child: Card(
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(16),
                          side: BorderSide(
                            color: n.unread ? cs.primary.withValues(alpha: 0.45) : cs.outline,
                          ),
                        ),
                        child: Padding(
                          padding: const EdgeInsets.all(14),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                children: [
                                  Text(
                                    '${n.badgeLabel} · ${n.unread ? 'Unread' : 'Read'}',
                                    style: tt.labelMedium?.copyWith(color: toneColor),
                                  ),
                                  Text(n.metaRight, style: tt.labelMedium),
                                ],
                              ),
                              const SizedBox(height: 6),
                              Text(n.title, style: tt.titleSmall),
                              const SizedBox(height: 4),
                              Text(n.summary, style: tt.bodySmall),
                            ],
                          ),
                        ),
                      ),
                    ),
                  );
                }),
                const SizedBox(height: 10),
              ],
            );
          }),
        ],
      ),
    );
  }
}

class _FilterChip extends StatelessWidget {
  final String label;
  final bool selected;
  final VoidCallback onTap;

  const _FilterChip({required this.label, required this.selected, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(right: 8),
      child: ChoiceChip(
        label: Text(label),
        selected: selected,
        onSelected: (_) => onTap(),
      ),
    );
  }
}

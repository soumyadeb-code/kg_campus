import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../data/campus_data.dart';
import '../state/campus_controller.dart';
import '../theme/app_theme.dart';
import '../widgets/shared_widgets.dart';
import 'results_growth_screens.dart';

class AcademicsScreen extends StatelessWidget {
  const AcademicsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final stu = context.watch<CampusController>().activeStudent;
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;
    final dueCount = stu.homework.where((h) => !h.submitted).length;

    return SafeArea(
      child: ListView(
        padding: const EdgeInsets.fromLTRB(16, 16, 16, 24),
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('Academics', style: tt.headlineMedium),
                  Text('${stu.name} · ${stu.shortClass}', style: tt.bodySmall),
                ],
              ),
              Text(
                stu.session,
                style: tt.labelMedium?.copyWith(color: cs.primary),
              ),
            ],
          ),
          const SizedBox(height: 16),

          // Weekly Progress Banner
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: cs.primary,
              borderRadius: BorderRadius.circular(18),
            ),
            child: Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        "This Week's Progress",
                        style: tt.labelMedium?.copyWith(color: cs.onPrimary.withValues(alpha: 0.9)),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        '${stu.activeSubjectsCount} of ${stu.totalSubjectsCount} Subjects Active',
                        style: tt.titleMedium?.copyWith(color: cs.onPrimary),
                      ),
                      const SizedBox(height: 10),
                      ClipRRect(
                        borderRadius: BorderRadius.circular(99),
                        child: LinearProgressIndicator(
                          value: stu.weeklyProgressPct / 100,
                          minHeight: 8,
                          backgroundColor: Colors.white.withValues(alpha: 0.25),
                          color: Colors.white,
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: 14),
                CircleAvatar(
                  radius: 24,
                  backgroundColor: Colors.white.withValues(alpha: 0.2),
                  child: Icon(Icons.school_rounded, color: cs.onPrimary),
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),

          // 2-Column Academic Modules Grid
          GridView.count(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            crossAxisCount: 2,
            mainAxisSpacing: 12,
            crossAxisSpacing: 12,
            childAspectRatio: 1.15,
            children: [
              _ModuleCard(
                icon: Icons.edit_note_rounded,
                title: 'Homework',
                subtitle: 'Daily tasks & uploads',
                badge: dueCount > 0 ? '$dueCount Due' : 'All Done',
                badgeWarning: dueCount > 0,
                onTap: () => Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => const HomeworkScreen()),
                ),
              ),
              _ModuleCard(
                icon: Icons.fact_check_rounded,
                title: 'Topic Cover',
                subtitle: 'Daily covered topics',
                onTap: () => Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => const TopicsScreen()),
                ),
              ),
              _ModuleCard(
                icon: Icons.schedule_rounded,
                title: 'Timetable',
                subtitle: 'Weekly class periods',
                onTap: () => Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => const TimetableScreen()),
                ),
              ),
              _ModuleCard(
                icon: Icons.library_books_rounded,
                title: 'Subjects',
                subtitle: '${stu.totalSubjectsCount} active subjects',
                onTap: () => Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => const SubjectsScreen()),
                ),
              ),
              _ModuleCard(
                icon: Icons.monitoring_rounded,
                title: 'Growth Report',
                subtitle: 'Year-wise progress',
                onTap: () => Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => const GrowthReportScreen()),
                ),
              ),
              _ModuleCard(
                icon: Icons.workspace_premium_rounded,
                title: 'Exams & Results',
                subtitle: 'Schedules & report cards',
                onTap: () => Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => const ResultsScreen()),
                ),
              ),
            ],
          ),
          const SizedBox(height: 14),

          Card(
            child: ListTile(
              onTap: () => Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => const LibraryScreen()),
              ),
              leading: Container(
                width: 44,
                height: 44,
                decoration: BoxDecoration(
                  color: cs.primaryContainer,
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Icon(Icons.auto_stories_rounded, color: cs.onPrimaryContainer),
              ),
              title: Text('Digital Library', style: tt.titleSmall),
              subtitle: Text('E-books and reading guides for ${stu.className}', style: tt.bodySmall),
              trailing: const Icon(Icons.chevron_right_rounded),
            ),
          ),
        ],
      ),
    );
  }
}

class _ModuleCard extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;
  final String? badge;
  final bool badgeWarning;
  final VoidCallback onTap;

  const _ModuleCard({
    required this.icon,
    required this.title,
    required this.subtitle,
    this.badge,
    this.badgeWarning = false,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;
    return InkWell(
      borderRadius: BorderRadius.circular(16),
      onTap: onTap,
      child: Card(
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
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
                  if (badge != null)
                    Text(
                      badge!,
                      style: tt.labelMedium?.copyWith(
                        color: badgeWarning ? AppColors.warning : cs.primary,
                      ),
                    ),
                ],
              ),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title, style: tt.titleSmall),
                  const SizedBox(height: 2),
                  Text(
                    subtitle,
                    style: tt.bodySmall,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class HomeworkScreen extends StatelessWidget {
  const HomeworkScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final ctrl = context.watch<CampusController>();
    final stu = ctrl.activeStudent;
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;

    return Scaffold(
      appBar: AppBar(title: const Text('Homework')),
      body: ListView.separated(
        padding: const EdgeInsets.all(16),
        itemCount: stu.homework.length,
        separatorBuilder: (_, __) => const SizedBox(height: 12),
        itemBuilder: (ctx, i) {
          final hw = stu.homework[i];
          return Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(hw.subject, style: tt.labelMedium?.copyWith(color: cs.primary)),
                      Text(
                        hw.submitted ? 'Submitted' : 'Due ${hw.dueDate}',
                        style: tt.labelMedium?.copyWith(
                          color: hw.submitted ? AppColors.success : AppColors.warning,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 6),
                  Text(hw.title, style: tt.titleMedium),
                  const SizedBox(height: 4),
                  Text(hw.description, style: tt.bodySmall),
                  const SizedBox(height: 12),
                  const Divider(),
                  const SizedBox(height: 8),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(hw.teacher, style: tt.bodySmall),
                      FilledButton.tonalIcon(
                        onPressed: () {
                          final nowDone = ctrl.toggleHomework(hw.id);
                          showAppToast(
                            context,
                            nowDone ? 'Marked as submitted' : 'Moved back to pending',
                          );
                        },
                        icon: Icon(
                          hw.submitted
                              ? Icons.check_circle_rounded
                              : Icons.radio_button_unchecked_rounded,
                          size: 16,
                        ),
                        label: Text(hw.submitted ? 'Done' : 'Mark Submitted'),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}

class TopicsScreen extends StatelessWidget {
  const TopicsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final stu = context.watch<CampusController>().activeStudent;
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;

    return Scaffold(
      appBar: AppBar(title: const Text('Topic Cover')),
      body: ListView.separated(
        padding: const EdgeInsets.all(16),
        itemCount: stu.coveredTopics.length,
        separatorBuilder: (_, __) => const SizedBox(height: 12),
        itemBuilder: (_, i) {
          final topic = stu.coveredTopics[i];
          return Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        '${topic.subject} · ${topic.chapter}',
                        style: tt.labelMedium?.copyWith(color: cs.primary),
                      ),
                      Text(topic.time, style: tt.bodySmall),
                    ],
                  ),
                  const SizedBox(height: 6),
                  Text(topic.topic, style: tt.titleSmall),
                  const SizedBox(height: 4),
                  Text(topic.summary, style: tt.bodySmall),
                  const SizedBox(height: 6),
                  Text(topic.teacher, style: tt.bodySmall),
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}

class TimetableScreen extends StatefulWidget {
  const TimetableScreen({super.key});

  @override
  State<TimetableScreen> createState() => _TimetableScreenState();
}

class _TimetableScreenState extends State<TimetableScreen> {
  int _dayIdx = 0;

  @override
  Widget build(BuildContext context) {
    final stu = context.watch<CampusController>().activeStudent;
    final idx = _dayIdx.clamp(0, stu.timetable.length - 1);
    final routine = stu.timetable[idx];
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;

    return Scaffold(
      appBar: AppBar(title: const Text('Timetable')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: stu.timetable.asMap().entries.map((entry) {
                final selected = entry.key == idx;
                return Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: ChoiceChip(
                    label: Text(entry.value.day),
                    selected: selected,
                    onSelected: (_) => setState(() => _dayIdx = entry.key),
                  ),
                );
              }).toList(),
            ),
          ),
          const SizedBox(height: 16),
          Card(
            child: Column(
              children: routine.periods.asMap().entries.map((entry) {
                final p = entry.value;
                return Column(
                  children: [
                    if (entry.key > 0) const Divider(),
                    ListTile(
                      tileColor: p.active ? cs.primaryContainer.withValues(alpha: 0.45) : null,
                      leading: Container(
                        width: 40,
                        height: 40,
                        decoration: BoxDecoration(
                          color: cs.primaryContainer,
                          borderRadius: BorderRadius.circular(10),
                        ),
                        child: Icon(subjectIconData(p.iconKey), color: cs.primary),
                      ),
                      title: Text(p.subject, style: tt.titleSmall),
                      subtitle: Text('${p.teacher} · ${p.room}', style: tt.bodySmall),
                      trailing: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          Text(p.time, style: tt.labelMedium),
                          Text(p.endTime, style: tt.bodySmall),
                        ],
                      ),
                    ),
                  ],
                );
              }).toList(),
            ),
          ),
        ],
      ),
    );
  }
}

class SubjectsScreen extends StatelessWidget {
  const SubjectsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final stu = context.watch<CampusController>().activeStudent;
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;

    return Scaffold(
      appBar: AppBar(title: const Text('Subjects')),
      body: ListView.separated(
        padding: const EdgeInsets.all(16),
        itemCount: stu.subjects.length,
        separatorBuilder: (_, __) => const SizedBox(height: 12),
        itemBuilder: (_, i) {
          final sub = stu.subjects[i];
          return Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Container(
                        width: 40,
                        height: 40,
                        decoration: BoxDecoration(
                          color: cs.primaryContainer,
                          borderRadius: BorderRadius.circular(10),
                        ),
                        child: Icon(subjectIconData(sub.iconKey), color: cs.primary),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(sub.name, style: tt.titleSmall),
                            Text('${sub.teacher} · ${sub.code}', style: tt.bodySmall),
                          ],
                        ),
                      ),
                      Text('${sub.progress}%', style: tt.labelMedium?.copyWith(color: cs.primary)),
                    ],
                  ),
                  const SizedBox(height: 12),
                  ClipRRect(
                    borderRadius: BorderRadius.circular(99),
                    child: LinearProgressIndicator(
                      value: sub.progress / 100,
                      minHeight: 6,
                      backgroundColor: cs.surfaceContainerHighest,
                    ),
                  ),
                  const SizedBox(height: 8),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text('Next: ${sub.nextTopic}', style: tt.bodySmall),
                      Text('${sub.weeklyClasses} / wk', style: tt.bodySmall),
                    ],
                  ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}

class LibraryScreen extends StatelessWidget {
  const LibraryScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;

    return Scaffold(
      appBar: AppBar(title: const Text('Digital Library')),
      body: ListView.separated(
        padding: const EdgeInsets.all(16),
        itemCount: kLibraryBooks.length,
        separatorBuilder: (_, __) => const SizedBox(height: 12),
        itemBuilder: (_, i) {
          final b = kLibraryBooks[i];
          return Card(
            child: ListTile(
              contentPadding: const EdgeInsets.all(14),
              leading: Container(
                width: 44,
                height: 54,
                decoration: BoxDecoration(
                  color: cs.primaryContainer,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Icon(Icons.auto_stories_rounded, color: cs.primary),
              ),
              title: Text(b.title, style: tt.titleSmall),
              subtitle: Text('${b.subject} · ${b.author} · ${b.pages} pages', style: tt.bodySmall),
              onTap: () => showAppToast(context, 'Opened "${b.title}"'),
            ),
          );
        },
      ),
    );
  }
}

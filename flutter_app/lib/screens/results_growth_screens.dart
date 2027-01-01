import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../models/campus_models.dart';
import '../state/campus_controller.dart';
import '../theme/app_theme.dart';
import '../widgets/shared_widgets.dart';

class ResultsScreen extends StatefulWidget {
  const ResultsScreen({super.key});

  @override
  State<ResultsScreen> createState() => _ResultsScreenState();
}

class _ResultsScreenState extends State<ResultsScreen> {
  ExamTermKey _selectedTerm = ExamTermKey.mid;

  void _openReportCardModal(BuildContext context, ExamResult result) {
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
                Text(result.title, style: tt.titleMedium),
                Text(
                  '${stu.name} · ${stu.shortClass} · Roll ${stu.rollNo}',
                  style: tt.bodySmall,
                ),
                const SizedBox(height: 14),
                Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: Theme.of(ctx).scaffoldBackgroundColor,
                    borderRadius: BorderRadius.circular(14),
                    border: Border.all(color: cs.outline),
                  ),
                  child: Column(
                    children: [
                      ...result.subjects.map(
                        (s) => Padding(
                          padding: const EdgeInsets.only(bottom: 8),
                          child: Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Text(s.name, style: tt.bodyMedium),
                              Text(
                                s.marks != null
                                    ? '${s.marks} / ${s.max}'
                                    : 'Pending',
                                style: tt.titleSmall,
                              ),
                            ],
                          ),
                        ),
                      ),
                      const Divider(),
                      const SizedBox(height: 8),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Text('Total / Grade', style: tt.titleSmall),
                          Text(
                            '${result.totalMarks} · ${result.grade}',
                            style: tt.titleSmall?.copyWith(color: cs.primary),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
                Text('Class Teacher Remarks', style: tt.labelMedium),
                const SizedBox(height: 4),
                Text(result.remarks, style: tt.bodySmall),
                const SizedBox(height: 16),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton.icon(
                    onPressed: () {
                      Navigator.pop(ctx);
                      showAppToast(
                        context,
                        '${result.title} PDF saved to device',
                      );
                    },
                    icon: const Icon(Icons.download_rounded, size: 18),
                    label: const Text('Download Report Card'),
                    style: FilledButton.styleFrom(
                      padding: const EdgeInsets.symmetric(vertical: 13),
                      shape: const StadiumBorder(),
                    ),
                  ),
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
    final result = stu.exams[_selectedTerm]!;

    return Scaffold(
      appBar: AppBar(title: const Text('Results & Growth')),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 8, 16, 28),
        children: [
          _StudentSummaryCard(student: stu),
          const SizedBox(height: 14),
          _ResultsGrowthTabs(
            isGrowth: false,
            onSelectGrowth: () => Navigator.pushReplacement(
              context,
              MaterialPageRoute(builder: (_) => const GrowthReportScreen()),
            ),
          ),
          const SizedBox(height: 16),

          // Term selector cards
          Row(
            children: ExamTermKey.values.map((key) {
              final exam = stu.exams[key]!;
              final selected = key == _selectedTerm;
              return Expanded(
                child: Padding(
                  padding: EdgeInsets.only(
                    right: key == ExamTermKey.finalTerm ? 0 : 8,
                  ),
                  child: InkWell(
                    borderRadius: BorderRadius.circular(14),
                    onTap: () => setState(() => _selectedTerm = key),
                    child: Container(
                      padding: const EdgeInsets.symmetric(
                        vertical: 12,
                        horizontal: 8,
                      ),
                      decoration: BoxDecoration(
                        color: selected ? cs.primaryContainer : cs.surface,
                        borderRadius: BorderRadius.circular(14),
                        border: Border.all(
                          color: selected ? cs.primary : cs.outline,
                          width: selected ? 1.5 : 1,
                        ),
                      ),
                      child: Column(
                        children: [
                          Text(
                            exam.label,
                            style: tt.labelMedium?.copyWith(
                              color: selected ? cs.primary : cs.onSurface,
                            ),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            exam.percentage,
                            style: tt.bodySmall?.copyWith(fontSize: 11),
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
              );
            }).toList(),
          ),
          const SizedBox(height: 14),

          // Total Marks & Percentage Mint Cards
          Row(
            children: [
              Expanded(
                child: Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: cs.primaryContainer,
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Total Marks',
                        style: tt.bodySmall?.copyWith(
                          color: cs.onPrimaryContainer,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        result.totalMarks,
                        style: tt.headlineSmall?.copyWith(
                          color: cs.onPrimaryContainer,
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: cs.primaryContainer,
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Percentage',
                        style: tt.bodySmall?.copyWith(
                          color: cs.onPrimaryContainer,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        result.percentage,
                        style: tt.headlineSmall?.copyWith(
                          color: cs.onPrimaryContainer,
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),

          // Overall Grade row
          Card(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
              child: Row(
                children: [
                  CircleAvatar(
                    radius: 20,
                    backgroundColor: cs.primaryContainer,
                    child: Text(
                      result.grade,
                      style: tt.titleMedium?.copyWith(color: cs.primary),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('Overall Grade', style: tt.titleSmall),
                        Text(result.status, style: tt.bodySmall),
                      ],
                    ),
                  ),
                  TextButton.icon(
                    onPressed: () => _openReportCardModal(context, result),
                    icon: const Icon(Icons.description_outlined, size: 18),
                    label: const Text('Report Card'),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),

          // Subject progress bars
          Text('Subject Breakdown', style: tt.titleMedium),
          const SizedBox(height: 10),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                children: result.subjects.map((subj) {
                  final val = subj.marks != null ? subj.marks! / subj.max : 0.0;
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(subj.name, style: tt.bodyMedium),
                            Text(
                              subj.marks != null
                                  ? '${subj.marks}/${subj.max}'
                                  : 'Pending',
                              style: tt.titleSmall,
                            ),
                          ],
                        ),
                        const SizedBox(height: 6),
                        ClipRRect(
                          borderRadius: BorderRadius.circular(99),
                          child: LinearProgressIndicator(
                            value: val,
                            minHeight: 8,
                            backgroundColor: cs.surfaceContainerHighest,
                            color: subj.marks != null
                                ? cs.primary
                                : cs.outlineVariant,
                          ),
                        ),
                      ],
                    ),
                  );
                }).toList(),
              ),
            ),
          ),
          const SizedBox(height: 12),

          // Teacher remarks
          Card(
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Icon(
                        Icons.format_quote_rounded,
                        size: 20,
                        color: cs.primary,
                      ),
                      const SizedBox(width: 6),
                      Text('Teacher Remarks', style: tt.titleSmall),
                    ],
                  ),
                  const SizedBox(height: 6),
                  Text(result.remarks, style: tt.bodyMedium),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class GrowthReportScreen extends StatefulWidget {
  const GrowthReportScreen({super.key});

  @override
  State<GrowthReportScreen> createState() => _GrowthReportScreenState();
}

class _GrowthReportScreenState extends State<GrowthReportScreen> {
  bool _bySubject = false;
  int _activeYearIndex = -1;

  @override
  Widget build(BuildContext context) {
    final stu = context.watch<CampusController>().activeStudent;
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;
    final activeIdx =
        _activeYearIndex >= 0 && _activeYearIndex < stu.yearlyGrowth.length
            ? _activeYearIndex
            : stu.yearlyGrowth.length - 1;
    final activeYear = stu.yearlyGrowth[activeIdx];

    return Scaffold(
      appBar: AppBar(title: const Text('Growth Report')),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 8, 16, 28),
        children: [
          _StudentSummaryCard(student: stu),
          const SizedBox(height: 14),
          _ResultsGrowthTabs(
            isGrowth: true,
            onSelectResults: () => Navigator.pushReplacement(
              context,
              MaterialPageRoute(builder: (_) => const ResultsScreen()),
            ),
          ),
          const SizedBox(height: 16),

          // Summary cards
          Row(
            children: [
              Expanded(
                child: Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: cs.primary,
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Overall Growth',
                        style: tt.bodySmall?.copyWith(
                          color: cs.onPrimary.withValues(alpha: 0.85),
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        stu.growthHeadline,
                        style: tt.headlineSmall?.copyWith(color: cs.onPrimary),
                      ),
                      Text(
                        '${stu.prevPct} → ${stu.currPct}',
                        style: tt.bodySmall?.copyWith(
                          color: cs.onPrimary.withValues(alpha: 0.9),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Container(
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: cs.primaryContainer,
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        stu.currClassLabel,
                        style: tt.bodySmall?.copyWith(
                          color: cs.onPrimaryContainer,
                        ),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                      const SizedBox(height: 4),
                      Text(
                        stu.currPct,
                        style: tt.headlineSmall?.copyWith(
                          color: cs.onPrimaryContainer,
                        ),
                      ),
                      Text(
                        stu.currScoreText,
                        style: tt.bodySmall?.copyWith(
                          color: cs.onPrimaryContainer,
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),

          // Segmented Toggle
          SegmentedButton<bool>(
            segments: const [
              ButtonSegment<bool>(
                value: false,
                label: Text('Yearly Trend'),
                icon: Icon(Icons.bar_chart_rounded, size: 18),
              ),
              ButtonSegment<bool>(
                value: true,
                label: Text('By Subject'),
                icon: Icon(Icons.compare_arrows_rounded, size: 18),
              ),
            ],
            selected: {_bySubject},
            onSelectionChanged: (sel) =>
                setState(() => _bySubject = sel.first),
          ),
          const SizedBox(height: 14),

          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    _bySubject
                        ? 'Previous vs Current Score'
                        : 'Year-wise Average (${activeYear.year})',
                    style: tt.titleSmall,
                  ),
                  const SizedBox(height: 4),
                  Text(
                    _bySubject
                        ? 'Comparing subject progress across terms'
                        : '${activeYear.cls}: ${activeYear.total}/${activeYear.max} (${activeYear.delta})',
                    style: tt.bodySmall,
                  ),
                  const SizedBox(height: 14),
                  SizedBox(
                    height: 200,
                    width: double.infinity,
                    child: _bySubject
                        ? CustomPaint(
                            painter: SubjectComparisonPainter(
                              data: stu.subjectGrowth,
                              gridColor: cs.outline,
                              labelColor: cs.onSurfaceVariant,
                              prevColor: cs.outlineVariant,
                              currColor: cs.primary,
                            ),
                          )
                        : LayoutBuilder(
                            builder: (context, constraints) {
                              return GestureDetector(
                                onTapDown: (details) {
                                  const leftPad = 30.0;
                                  final plotW =
                                      constraints.maxWidth - leftPad - 8;
                                  final dx = details.localPosition.dx - leftPad;
                                  if (dx < 0 || plotW <= 0) return;
                                  final idx = (dx /
                                          (plotW / stu.yearlyGrowth.length))
                                      .floor()
                                      .clamp(0, stu.yearlyGrowth.length - 1);
                                  setState(() => _activeYearIndex = idx);
                                },
                                child: CustomPaint(
                                  painter: GrowthHistogramPainter(
                                    data: stu.yearlyGrowth,
                                    gridColor: cs.outline,
                                    labelColor: cs.onSurfaceVariant,
                                    trackColor: cs.surfaceContainerHighest,
                                    activeBarColor: cs.primary,
                                    inactiveBarColor:
                                        cs.primary.withValues(alpha: 0.35),
                                    activeIndex: activeIdx,
                                  ),
                                ),
                              );
                            },
                          ),
                  ),
                  if (_bySubject) ...[
                    const SizedBox(height: 10),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        _LegendDot(color: cs.outlineVariant, label: 'Previous'),
                        const SizedBox(width: 16),
                        _LegendDot(color: cs.primary, label: 'Current'),
                      ],
                    ),
                  ],
                ],
              ),
            ),
          ),
          const SizedBox(height: 14),

          // Breakdown List
          Text(
            _bySubject ? 'Subject Growth Details' : 'Yearly Breakdown',
            style: tt.titleMedium,
          ),
          const SizedBox(height: 10),
          if (_bySubject)
            ...stu.subjectGrowth.map((sg) {
              final delta = sg.curr - sg.prev;
              return Padding(
                padding: const EdgeInsets.only(bottom: 8),
                child: Card(
                  child: ListTile(
                    title: Text(sg.name, style: tt.titleSmall),
                    subtitle: Text(
                      'Previous ${sg.prev}% → Current ${sg.curr}%',
                      style: tt.bodySmall,
                    ),
                    trailing: Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 10,
                        vertical: 4,
                      ),
                      decoration: BoxDecoration(
                        color: cs.primaryContainer,
                        borderRadius: BorderRadius.circular(18),
                      ),
                      child: Text(
                        '+$delta%',
                        style: tt.labelMedium?.copyWith(color: cs.primary),
                      ),
                    ),
                  ),
                ),
              );
            })
          else
            ...stu.yearlyGrowth.asMap().entries.map((entry) {
              final idx = entry.key;
              final yg = entry.value;
              final isActive = idx == activeIdx;
              return Padding(
                padding: const EdgeInsets.only(bottom: 8),
                child: Card(
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(16),
                    side: BorderSide(
                      color: isActive ? cs.primary : cs.outline,
                      width: isActive ? 1.5 : 1,
                    ),
                  ),
                  child: ListTile(
                    onTap: () => setState(() => _activeYearIndex = idx),
                    title: Text('${yg.year} · ${yg.cls}', style: tt.titleSmall),
                    subtitle: Text(
                      '${yg.total} / ${yg.max} marks',
                      style: tt.bodySmall,
                    ),
                    trailing: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        Text(
                          '${yg.avg.toStringAsFixed(1)}%',
                          style: tt.titleSmall?.copyWith(color: cs.primary),
                        ),
                        Text(
                          yg.delta,
                          style: tt.bodySmall?.copyWith(
                            color: AppColors.success,
                            fontSize: 11,
                          ),
                        ),
                      ],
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

class _StudentSummaryCard extends StatelessWidget {
  final StudentProfile student;

  const _StudentSummaryCard({required this.student});

  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Row(
          children: [
            CircleAvatar(
              radius: 24,
              backgroundImage: AssetImage(student.avatarAsset),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(student.name, style: tt.titleMedium),
                  Text(
                    '${student.shortClass} · Roll ${student.rollNo} · ${student.session}',
                    style: tt.bodySmall,
                  ),
                ],
              ),
            ),
            CircleAvatar(
              radius: 18,
              backgroundColor: cs.primaryContainer,
              child: Text(
                '#${student.position}',
                style: tt.labelMedium?.copyWith(color: cs.primary),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _ResultsGrowthTabs extends StatelessWidget {
  final bool isGrowth;
  final VoidCallback? onSelectResults;
  final VoidCallback? onSelectGrowth;

  const _ResultsGrowthTabs({
    required this.isGrowth,
    this.onSelectResults,
    this.onSelectGrowth,
  });

  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;
    return Container(
      padding: const EdgeInsets.all(4),
      decoration: BoxDecoration(
        color: cs.surfaceContainerHighest,
        borderRadius: BorderRadius.circular(14),
      ),
      child: Row(
        children: [
          Expanded(
            child: InkWell(
              borderRadius: BorderRadius.circular(10),
              onTap: isGrowth ? onSelectResults : null,
              child: Container(
                padding: const EdgeInsets.symmetric(vertical: 10),
                decoration: BoxDecoration(
                  color: !isGrowth ? cs.surface : Colors.transparent,
                  borderRadius: BorderRadius.circular(10),
                ),
                alignment: Alignment.center,
                child: Text(
                  'Exam Results',
                  style: tt.labelLarge?.copyWith(
                    color: !isGrowth ? cs.primary : cs.onSurfaceVariant,
                  ),
                ),
              ),
            ),
          ),
          Expanded(
            child: InkWell(
              borderRadius: BorderRadius.circular(10),
              onTap: !isGrowth ? onSelectGrowth : null,
              child: Container(
                padding: const EdgeInsets.symmetric(vertical: 10),
                decoration: BoxDecoration(
                  color: isGrowth ? cs.surface : Colors.transparent,
                  borderRadius: BorderRadius.circular(10),
                ),
                alignment: Alignment.center,
                child: Text(
                  'Growth Report',
                  style: tt.labelLarge?.copyWith(
                    color: isGrowth ? cs.primary : cs.onSurfaceVariant,
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _LegendDot extends StatelessWidget {
  final Color color;
  final String label;

  const _LegendDot({required this.color, required this.label});

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Container(
          width: 10,
          height: 10,
          decoration: BoxDecoration(color: color, shape: BoxShape.circle),
        ),
        const SizedBox(width: 6),
        Text(label, style: Theme.of(context).textTheme.bodySmall),
      ],
    );
  }
}

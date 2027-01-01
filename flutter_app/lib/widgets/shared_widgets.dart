import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../data/campus_data.dart';
import '../models/campus_models.dart';
import '../state/campus_controller.dart';
import '../theme/app_theme.dart';

IconData subjectIconData(String key) {
  switch (key) {
    case 'calculate':
      return Icons.calculate_rounded;
    case 'science':
      return Icons.science_rounded;
    case 'book':
      return Icons.menu_book_rounded;
    case 'languages':
      return Icons.translate_rounded;
    case 'globe':
      return Icons.public_rounded;
    case 'palette':
      return Icons.palette_rounded;
    case 'music':
      return Icons.music_note_rounded;
    case 'trophy':
      return Icons.emoji_events_rounded;
    default:
      return Icons.menu_book_rounded;
  }
}

String formatRupees(int amount) {
  final str = amount.toString();
  if (str.length <= 3) return '₹$str';
  final last3 = str.substring(str.length - 3);
  final rest = str.substring(0, str.length - 3);
  final buf = StringBuffer();
  for (int i = 0; i < rest.length; i++) {
    if (i > 0 && (rest.length - i) % 2 == 0) buf.write(',');
    buf.write(rest[i]);
  }
  return '₹${buf.toString()},$last3';
}

void showAppToast(BuildContext context, String message) {
  ScaffoldMessenger.of(context)
    ..hideCurrentSnackBar()
    ..showSnackBar(
      SnackBar(
        content: Text(message),
        behavior: SnackBarBehavior.floating,
        duration: const Duration(milliseconds: 2200),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
      ),
    );
}

void showChildSwitcherSheet(BuildContext context) {
  final ctrl = context.read<CampusController>();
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
          padding: const EdgeInsets.fromLTRB(20, 0, 20, 20),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Switch Child', style: tt.titleMedium),
              const SizedBox(height: 4),
              Text(SchoolInfo.name, style: tt.bodySmall),
              const SizedBox(height: 16),
              ...ctrl.students.map((stu) {
                final selected = stu.id == ctrl.activeStudent.id;
                return Padding(
                  padding: const EdgeInsets.only(bottom: 10),
                  child: InkWell(
                    borderRadius: BorderRadius.circular(14),
                    onTap: () {
                      ctrl.selectChild(stu.id);
                      Navigator.pop(ctx);
                      showAppToast(context, 'Switched to ${stu.name} (${stu.shortClass})');
                    },
                    child: Container(
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: selected ? cs.primaryContainer : cs.surface,
                        borderRadius: BorderRadius.circular(14),
                        border: Border.all(
                          color: selected ? cs.primary : cs.outline,
                        ),
                      ),
                      child: Row(
                        children: [
                          CircleAvatar(
                            radius: 22,
                            backgroundImage: AssetImage(stu.avatarAsset),
                          ),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(stu.name, style: tt.titleSmall),
                                Text(
                                  '${stu.shortClass} · Roll ${stu.rollNo} · ${stu.points} pts',
                                  style: tt.bodySmall,
                                ),
                              ],
                            ),
                          ),
                          if (selected)
                            CircleAvatar(
                              radius: 12,
                              backgroundColor: cs.primary,
                              child: Icon(Icons.check, size: 14, color: cs.onPrimary),
                            ),
                        ],
                      ),
                    ),
                  ),
                );
              }),
            ],
          ),
        ),
      );
    },
  );
}

void showSchoolHelpSheet(BuildContext context) {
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
              Text('School Office Support', style: tt.titleMedium),
              const SizedBox(height: 4),
              Text(SchoolInfo.name, style: tt.bodySmall),
              const SizedBox(height: 16),
              Container(
                decoration: BoxDecoration(
                  color: Theme.of(ctx).scaffoldBackgroundColor,
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: cs.outline),
                ),
                child: Column(
                  children: [
                    ListTile(
                      leading: Icon(Icons.call_rounded, color: cs.primary),
                      title: Text('Phone', style: tt.bodySmall),
                      subtitle: Text(SchoolInfo.officePhone, style: tt.titleSmall),
                    ),
                    const Divider(),
                    ListTile(
                      leading: Icon(Icons.mail_rounded, color: cs.primary),
                      title: Text('Email', style: tt.bodySmall),
                      subtitle: Text(SchoolInfo.officeEmail, style: tt.titleSmall),
                    ),
                    const Divider(),
                    ListTile(
                      leading: Icon(Icons.location_on_rounded, color: cs.primary),
                      title: Text(SchoolInfo.officeHours, style: tt.bodySmall),
                      subtitle: Text(SchoolInfo.address, style: tt.bodySmall),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 16),
              SizedBox(
                width: double.infinity,
                child: FilledButton(
                  onPressed: () => Navigator.pop(ctx),
                  style: FilledButton.styleFrom(
                    padding: const EdgeInsets.symmetric(vertical: 14),
                    shape: const StadiumBorder(),
                  ),
                  child: const Text('Got it'),
                ),
              ),
            ],
          ),
        ),
      );
    },
  );
}

class RouteMapPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final sx = size.width / 320;
    final sy = size.height / 144;

    canvas.drawRect(
      Offset.zero & size,
      Paint()..color = const Color(0xFFF1F3F4),
    );

    final parkPaint = Paint()..color = const Color(0xFFCEEAD6);
    canvas.drawRRect(
      RRect.fromRectAndRadius(
        Rect.fromLTWH(16 * sx, 12 * sy, 68 * sx, 36 * sy),
        Radius.circular(6 * sx),
      ),
      parkPaint,
    );
    canvas.drawRRect(
      RRect.fromRectAndRadius(
        Rect.fromLTWH(224 * sx, 82 * sy, 78 * sx, 44 * sy),
        Radius.circular(6 * sx),
      ),
      parkPaint,
    );

    final lake = Path()
      ..moveTo(232 * sx, 14 * sy)
      ..quadraticBezierTo(268 * sx, 8 * sy, 300 * sx, 22 * sy)
      ..quadraticBezierTo(306 * sx, 42 * sy, 276 * sx, 46 * sy)
      ..quadraticBezierTo(244 * sx, 44 * sy, 232 * sx, 14 * sy)
      ..close();
    canvas.drawPath(lake, Paint()..color = const Color(0xFFD2E3FC));

    final road = Paint()
      ..color = Colors.white
      ..strokeWidth = 4.5 * sx;
    canvas.drawLine(Offset(0, 40 * sy), Offset(size.width, 40 * sy), road);
    canvas.drawLine(Offset(0, 96 * sy), Offset(size.width, 96 * sy), road);
    canvas.drawLine(Offset(96 * sx, 0), Offset(96 * sx, size.height), road);
    canvas.drawLine(Offset(210 * sx, 0), Offset(210 * sx, size.height), road);

    canvas.drawLine(
      Offset(0, 84 * sy),
      Offset(size.width, 54 * sy),
      Paint()
        ..color = const Color(0xFFFDE293)
        ..strokeWidth = 7 * sx
        ..strokeCap = StrokeCap.round,
    );
    canvas.drawLine(
      Offset(0, 84 * sy),
      Offset(size.width, 54 * sy),
      Paint()
        ..color = const Color(0xFFFEF7E0)
        ..strokeWidth = 4 * sx
        ..strokeCap = StrokeCap.round,
    );

    final routeRemain = Path()
      ..moveTo(28 * sx, 108 * sy)
      ..quadraticBezierTo(92 * sx, 104 * sy, 134 * sx, 72 * sy)
      ..quadraticBezierTo(176 * sx, 58 * sy, 218 * sx, 52 * sy)
      ..quadraticBezierTo(255 * sx, 44 * sy, 288 * sx, 32 * sy);
    canvas.drawPath(
      routeRemain,
      Paint()
        ..color = const Color(0xFF1A73E8).withValues(alpha: 0.45)
        ..style = PaintingStyle.stroke
        ..strokeWidth = 4 * sx
        ..strokeCap = StrokeCap.round,
    );

    final routeDone = Path()
      ..moveTo(28 * sx, 108 * sy)
      ..quadraticBezierTo(92 * sx, 104 * sy, 134 * sx, 72 * sy);
    canvas.drawPath(
      routeDone,
      Paint()
        ..color = AppColors.lightPrimary
        ..style = PaintingStyle.stroke
        ..strokeWidth = 5 * sx
        ..strokeCap = StrokeCap.round,
    );

    // Start marker
    canvas.drawCircle(Offset(28 * sx, 108 * sy), 5 * sx, Paint()..color = Colors.white);
    canvas.drawCircle(
      Offset(28 * sx, 108 * sy),
      5 * sx,
      Paint()
        ..color = AppColors.lightPrimary
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2.5 * sx,
    );

    // School pin
    canvas.drawCircle(Offset(288 * sx, 32 * sy), 6.5 * sx, Paint()..color = AppColors.darkNavy);

    // Live bus dot
    canvas.drawCircle(
      Offset(134 * sx, 72 * sy),
      12 * sx,
      Paint()..color = AppColors.primaryGreen.withValues(alpha: 0.25),
    );
    canvas.drawCircle(Offset(134 * sx, 72 * sy), 7.5 * sx, Paint()..color = AppColors.lightPrimary);
    canvas.drawCircle(
      Offset(134 * sx, 72 * sy),
      7.5 * sx,
      Paint()
        ..color = Colors.white
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2 * sx,
    );
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

class GrowthHistogramPainter extends CustomPainter {
  final List<YearlyGrowthPoint> data;
  final Color gridColor;
  final Color labelColor;
  final Color trackColor;
  final Color activeBarColor;
  final Color inactiveBarColor;
  final int activeIndex;

  GrowthHistogramPainter({
    required this.data,
    required this.gridColor,
    required this.labelColor,
    required this.trackColor,
    required this.activeBarColor,
    required this.inactiveBarColor,
    required this.activeIndex,
  });

  @override
  void paint(Canvas canvas, Size size) {
    const leftPad = 30.0;
    const topPad = 24.0;
    const bottomPad = 34.0;
    final plotW = size.width - leftPad - 8;
    final plotH = size.height - topPad - bottomPad;
    final baseY = topPad + plotH;

    final gridPaint = Paint()
      ..color = gridColor
      ..strokeWidth = 1;

    for (final tick in [0, 50, 100]) {
      final y = baseY - (tick / 100) * plotH;
      canvas.drawLine(Offset(leftPad, y), Offset(size.width - 6, y), gridPaint);
      _drawText(
        canvas,
        '$tick',
        Offset(leftPad - 6, y - 6),
        color: labelColor,
        fontSize: 10,
        alignRight: true,
      );
    }

    final binW = plotW / data.length;
    final barW = (binW - 10).clamp(22.0, 48.0);

    for (int i = 0; i < data.length; i++) {
      final d = data[i];
      final h = (d.avg / 100) * plotH;
      final x = leftPad + i * binW + (binW - barW) / 2;
      final y = baseY - h;

      canvas.drawRRect(
        RRect.fromRectAndRadius(
          Rect.fromLTWH(x, topPad, barW, plotH),
          const Radius.circular(6),
        ),
        Paint()..color = trackColor,
      );

      canvas.drawRRect(
        RRect.fromRectAndRadius(
          Rect.fromLTWH(x, y, barW, h),
          const Radius.circular(6),
        ),
        Paint()..color = i == activeIndex ? activeBarColor : inactiveBarColor,
      );

      _drawText(
        canvas,
        '${d.avg.toStringAsFixed(1)}%',
        Offset(x + barW / 2, y - 16),
        color: i == activeIndex ? activeBarColor : labelColor,
        fontSize: 10,
        fontWeight: FontWeight.w600,
        centered: true,
      );

      _drawText(
        canvas,
        d.year,
        Offset(x + barW / 2, baseY + 6),
        color: labelColor,
        fontSize: 11,
        fontWeight: FontWeight.w600,
        centered: true,
      );

      _drawText(
        canvas,
        d.cls,
        Offset(x + barW / 2, baseY + 20),
        color: labelColor.withValues(alpha: 0.75),
        fontSize: 9,
        centered: true,
      );
    }
  }

  void _drawText(
    Canvas canvas,
    String text,
    Offset pos, {
    required Color color,
    double fontSize = 10,
    FontWeight fontWeight = FontWeight.w500,
    bool centered = false,
    bool alignRight = false,
  }) {
    final tp = TextPainter(
      text: TextSpan(
        text: text,
        style: TextStyle(color: color, fontSize: fontSize, fontWeight: fontWeight),
      ),
      textDirection: TextDirection.ltr,
    )..layout();
    final dx = centered
        ? pos.dx - tp.width / 2
        : alignRight
            ? pos.dx - tp.width
            : pos.dx;
    tp.paint(canvas, Offset(dx, pos.dy));
  }

  @override
  bool shouldRepaint(covariant GrowthHistogramPainter old) =>
      old.activeIndex != activeIndex || old.data != data;
}

class SubjectComparisonPainter extends CustomPainter {
  final List<SubjectGrowthPoint> data;
  final Color gridColor;
  final Color labelColor;
  final Color prevColor;
  final Color currColor;

  SubjectComparisonPainter({
    required this.data,
    required this.gridColor,
    required this.labelColor,
    required this.prevColor,
    required this.currColor,
  });

  @override
  void paint(Canvas canvas, Size size) {
    const leftPad = 30.0;
    const topPad = 22.0;
    const bottomPad = 26.0;
    final plotW = size.width - leftPad - 8;
    final plotH = size.height - topPad - bottomPad;
    final baseY = topPad + plotH;

    final gridPaint = Paint()
      ..color = gridColor
      ..strokeWidth = 1;

    for (final tick in [0, 50, 100]) {
      final y = baseY - (tick / 100) * plotH;
      canvas.drawLine(Offset(leftPad, y), Offset(size.width - 6, y), gridPaint);
    }

    final colW = plotW / data.length;
    const barW = 14.0;
    const gap = 4.0;

    for (int i = 0; i < data.length; i++) {
      final d = data[i];
      final cx = leftPad + i * colW + colW / 2;
      final prevH = (d.prev / 100) * plotH;
      final currH = (d.curr / 100) * plotH;

      canvas.drawRRect(
        RRect.fromRectAndRadius(
          Rect.fromLTWH(cx - barW - gap / 2, baseY - prevH, barW, prevH),
          const Radius.circular(4),
        ),
        Paint()..color = prevColor,
      );
      canvas.drawRRect(
        RRect.fromRectAndRadius(
          Rect.fromLTWH(cx + gap / 2, baseY - currH, barW, currH),
          const Radius.circular(4),
        ),
        Paint()..color = currColor,
      );

      final tp = TextPainter(
        text: TextSpan(
          text: d.short,
          style: TextStyle(color: labelColor, fontSize: 11, fontWeight: FontWeight.w600),
        ),
        textDirection: TextDirection.ltr,
      )..layout();
      tp.paint(canvas, Offset(cx - tp.width / 2, baseY + 6));
    }
  }

  @override
  bool shouldRepaint(covariant SubjectComparisonPainter old) => old.data != data;
}

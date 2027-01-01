import 'dart:math';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../state/campus_controller.dart';
import '../theme/app_theme.dart';
import '../widgets/shared_widgets.dart';

class GamesScreen extends StatefulWidget {
  const GamesScreen({super.key});

  @override
  State<GamesScreen> createState() => _GamesScreenState();
}

class _GamesScreenState extends State<GamesScreen> {
  // 'hub' | 'math' | 'memory'
  String _mode = 'hub';

  // Quick Math Sprint state
  final Random _rng = Random();
  int _qIndex = 0;
  int _mathScore = 0;
  bool _mathDone = false;
  late String _questionText;
  late int _correctAns;
  late List<int> _options;

  // Memory Match state
  static const List<IconData> _pairIcons = [
    Icons.star_rounded,
    Icons.bolt_rounded,
    Icons.palette_rounded,
    Icons.science_rounded,
    Icons.music_note_rounded,
    Icons.rocket_launch_rounded,
  ];
  List<int> _deck = [];
  List<int> _flipped = [];
  Set<int> _matched = {};
  int _moves = 0;
  bool _memoryLocked = false;
  bool _memoryDone = false;

  void _startMathGame() {
    _qIndex = 0;
    _mathScore = 0;
    _mathDone = false;
    _generateQuestion();
    setState(() => _mode = 'math');
  }

  void _generateQuestion() {
    final op = _rng.nextInt(3); // 0:+, 1:-, 2:x
    int a, b;
    if (op == 0) {
      a = 8 + _rng.nextInt(25);
      b = 4 + _rng.nextInt(20);
      _correctAns = a + b;
      _questionText = '$a + $b = ?';
    } else if (op == 1) {
      a = 20 + _rng.nextInt(30);
      b = 4 + _rng.nextInt(18);
      _correctAns = a - b;
      _questionText = '$a − $b = ?';
    } else {
      a = 2 + _rng.nextInt(10);
      b = 2 + _rng.nextInt(9);
      _correctAns = a * b;
      _questionText = '$a × $b = ?';
    }

    final set = <int>{_correctAns};
    while (set.length < 4) {
      final offset = (_rng.nextInt(9) - 4);
      final candidate = _correctAns + (offset == 0 ? 5 : offset);
      if (candidate >= 0) set.add(candidate);
    }
    _options = set.toList()..shuffle(_rng);
  }

  void _answerMath(int chosen) {
    if (_mathDone) return;
    if (chosen == _correctAns) {
      _mathScore += 20;
    }
    if (_qIndex >= 4) {
      setState(() => _mathDone = true);
      context.read<CampusController>().addGamePoints(
            isMath: true,
            points: _mathScore,
            score: _mathScore,
          );
      if (_mathScore > 0) {
        showAppToast(context, 'Great job! +$_mathScore Star Points earned');
      }
    } else {
      setState(() {
        _qIndex += 1;
        _generateQuestion();
      });
    }
  }

  void _startMemoryGame() {
    final deck = <int>[];
    for (int i = 0; i < _pairIcons.length; i++) {
      deck.add(i);
      deck.add(i);
    }
    deck.shuffle(_rng);
    setState(() {
      _deck = deck;
      _flipped = [];
      _matched = {};
      _moves = 0;
      _memoryLocked = false;
      _memoryDone = false;
      _mode = 'memory';
    });
  }

  void _tapCard(int index) {
    if (_memoryLocked || _memoryDone) return;
    if (_flipped.contains(index) || _matched.contains(index)) return;

    setState(() {
      _flipped.add(index);
    });

    if (_flipped.length == 2) {
      _moves += 1;
      final first = _flipped[0];
      final second = _flipped[1];
      if (_deck[first] == _deck[second]) {
        setState(() {
          _matched.addAll([first, second]);
          _flipped.clear();
        });
        if (_matched.length == _deck.length) {
          final bonus = max(20, 100 - (_moves - 6) * 5);
          setState(() => _memoryDone = true);
          context.read<CampusController>().addGamePoints(
                isMath: false,
                points: 20,
                score: bonus,
              );
          showAppToast(context, 'All matched! +20 Star Points earned');
        }
      } else {
        _memoryLocked = true;
        Future<void>.delayed(const Duration(milliseconds: 650), () {
          if (!mounted) return;
          setState(() {
            _flipped.clear();
            _memoryLocked = false;
          });
        });
      }
    }
  }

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
          Row(
            children: [
              if (_mode != 'hub')
                IconButton(
                  onPressed: () => setState(() => _mode = 'hub'),
                  icon: const Icon(Icons.arrow_back_rounded),
                ),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      _mode == 'math'
                          ? 'Quick Math Sprint'
                          : _mode == 'memory'
                              ? 'Memory Match'
                              : 'Brain Gym',
                      style: tt.headlineMedium,
                    ),
                    Text(
                      '${stu.firstName} · Play & earn Star Points',
                      style: tt.bodySmall,
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 14),

          // Star Points Banner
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
                  child: const Icon(
                    Icons.stars_rounded,
                    color: Colors.white,
                    size: 28,
                  ),
                ),
                const SizedBox(width: 14),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Total Star Points',
                        style: tt.labelMedium?.copyWith(
                          color: cs.onPrimary.withValues(alpha: 0.9),
                        ),
                      ),
                      Text(
                        '${stu.points} pts',
                        style: tt.headlineMedium?.copyWith(color: cs.onPrimary),
                      ),
                    ],
                  ),
                ),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    Text(
                      'Rank #${stu.position}',
                      style: tt.titleSmall?.copyWith(color: cs.onPrimary),
                    ),
                    Text(
                      '${stu.badges} Badges',
                      style: tt.bodySmall?.copyWith(
                        color: cs.onPrimary.withValues(alpha: 0.85),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),

          if (_mode == 'hub') ...[
            _GameCard(
              icon: Icons.calculate_rounded,
              title: 'Quick Math Sprint',
              subtitle: '5 rapid arithmetic questions · +20 pts each',
              bestScore: 'Best: ${ctrl.mathBestScore}',
              buttonLabel: 'Play Sprint',
              onTap: _startMathGame,
            ),
            const SizedBox(height: 12),
            _GameCard(
              icon: Icons.grid_view_rounded,
              title: 'Memory Match',
              subtitle: 'Match all 6 school symbol pairs · +20 pts win',
              bestScore: 'Best: ${ctrl.memoryBestScore}',
              buttonLabel: 'Play Match',
              onTap: _startMemoryGame,
            ),
          ] else if (_mode == 'math') ...[
            Card(
              child: Padding(
                padding: const EdgeInsets.all(20),
                child: _mathDone
                    ? Column(
                        children: [
                          CircleAvatar(
                            radius: 30,
                            backgroundColor: cs.primaryContainer,
                            child: Icon(
                              Icons.emoji_events_rounded,
                              size: 32,
                              color: cs.primary,
                            ),
                          ),
                          const SizedBox(height: 12),
                          Text('Sprint Complete!', style: tt.headlineSmall),
                          const SizedBox(height: 6),
                          Text(
                            'You scored $_mathScore / 100 Star Points',
                            style: tt.bodyMedium,
                          ),
                          const SizedBox(height: 18),
                          Row(
                            children: [
                              Expanded(
                                child: OutlinedButton(
                                  onPressed: () =>
                                      setState(() => _mode = 'hub'),
                                  style: OutlinedButton.styleFrom(
                                    shape: const StadiumBorder(),
                                  ),
                                  child: const Text('All Games'),
                                ),
                              ),
                              const SizedBox(width: 10),
                              Expanded(
                                child: FilledButton(
                                  onPressed: _startMathGame,
                                  style: FilledButton.styleFrom(
                                    shape: const StadiumBorder(),
                                  ),
                                  child: const Text('Play Again'),
                                ),
                              ),
                            ],
                          ),
                        ],
                      )
                    : Column(
                        children: [
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Text(
                                'Question ${_qIndex + 1} of 5',
                                style: tt.labelMedium,
                              ),
                              Text(
                                'Score: $_mathScore',
                                style: tt.labelMedium?.copyWith(
                                  color: cs.primary,
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 10),
                          ClipRRect(
                            borderRadius: BorderRadius.circular(99),
                            child: LinearProgressIndicator(
                              value: (_qIndex + 1) / 5,
                              minHeight: 7,
                              backgroundColor: cs.surfaceContainerHighest,
                            ),
                          ),
                          const SizedBox(height: 28),
                          Text(_questionText, style: tt.displaySmall),
                          const SizedBox(height: 26),
                          GridView.count(
                            shrinkWrap: true,
                            physics: const NeverScrollableScrollPhysics(),
                            crossAxisCount: 2,
                            mainAxisSpacing: 10,
                            crossAxisSpacing: 10,
                            childAspectRatio: 2.2,
                            children: _options.map((opt) {
                              return FilledButton.tonal(
                                onPressed: () => _answerMath(opt),
                                style: FilledButton.styleFrom(
                                  shape: RoundedRectangleBorder(
                                    borderRadius: BorderRadius.circular(14),
                                  ),
                                ),
                                child: Text(
                                  '$opt',
                                  style: tt.titleMedium,
                                ),
                              );
                            }).toList(),
                          ),
                        ],
                      ),
              ),
            ),
          ] else ...[
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text('Moves: $_moves', style: tt.titleSmall),
                        Text(
                          'Matched: ${_matched.length ~/ 2} / ${_pairIcons.length}',
                          style: tt.labelMedium?.copyWith(color: cs.primary),
                        ),
                      ],
                    ),
                    const SizedBox(height: 14),
                    GridView.builder(
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      itemCount: _deck.length,
                      gridDelegate:
                          const SliverGridDelegateWithFixedCrossAxisCount(
                        crossAxisCount: 4,
                        mainAxisSpacing: 10,
                        crossAxisSpacing: 10,
                      ),
                      itemBuilder: (context, idx) {
                        final isRevealed = _flipped.contains(idx) ||
                            _matched.contains(idx);
                        final isDone = _matched.contains(idx);
                        return InkWell(
                          borderRadius: BorderRadius.circular(14),
                          onTap: () => _tapCard(idx),
                          child: AnimatedContainer(
                            duration: const Duration(milliseconds: 220),
                            decoration: BoxDecoration(
                              color: isDone
                                  ? AppColors.lightMint
                                  : isRevealed
                                      ? cs.primaryContainer
                                      : cs.primary,
                              borderRadius: BorderRadius.circular(14),
                              border: Border.all(
                                color: isDone ? AppColors.success : cs.primary,
                              ),
                            ),
                            alignment: Alignment.center,
                            child: isRevealed
                                ? Icon(
                                    _pairIcons[_deck[idx]],
                                    size: 28,
                                    color: isDone
                                        ? AppColors.success
                                        : cs.primary,
                                  )
                                : const Icon(
                                    Icons.help_outline_rounded,
                                    size: 24,
                                    color: Colors.white,
                                  ),
                          ),
                        );
                      },
                    ),
                    if (_memoryDone) ...[
                      const SizedBox(height: 18),
                      Text(
                        'Wonderful memory! Finished in $_moves moves.',
                        style: tt.titleSmall?.copyWith(color: AppColors.success),
                        textAlign: TextAlign.center,
                      ),
                      const SizedBox(height: 12),
                      Row(
                        children: [
                          Expanded(
                            child: OutlinedButton(
                              onPressed: () => setState(() => _mode = 'hub'),
                              style: OutlinedButton.styleFrom(
                                shape: const StadiumBorder(),
                              ),
                              child: const Text('All Games'),
                            ),
                          ),
                          const SizedBox(width: 10),
                          Expanded(
                            child: FilledButton(
                              onPressed: _startMemoryGame,
                              style: FilledButton.styleFrom(
                                shape: const StadiumBorder(),
                              ),
                              child: const Text('Play Again'),
                            ),
                          ),
                        ],
                      ),
                    ],
                  ],
                ),
              ),
            ),
          ],
        ],
      ),
    );
  }
}

class _GameCard extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;
  final String bestScore;
  final String buttonLabel;
  final VoidCallback onTap;

  const _GameCard({
    required this.icon,
    required this.title,
    required this.subtitle,
    required this.bestScore,
    required this.buttonLabel,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Row(
          children: [
            Container(
              width: 54,
              height: 54,
              decoration: BoxDecoration(
                color: cs.primaryContainer,
                borderRadius: BorderRadius.circular(14),
              ),
              child: Icon(icon, color: cs.primary, size: 28),
            ),
            const SizedBox(width: 14),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title, style: tt.titleMedium),
                  const SizedBox(height: 2),
                  Text(subtitle, style: tt.bodySmall),
                  const SizedBox(height: 6),
                  Text(
                    bestScore,
                    style: tt.labelMedium?.copyWith(color: cs.primary),
                  ),
                ],
              ),
            ),
            const SizedBox(width: 8),
            FilledButton(
              onPressed: onTap,
              style: FilledButton.styleFrom(
                shape: const StadiumBorder(),
                padding: const EdgeInsets.symmetric(
                  horizontal: 14,
                  vertical: 10,
                ),
              ),
              child: Text(buttonLabel),
            ),
          ],
        ),
      ),
    );
  }
}

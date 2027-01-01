import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:provider/provider.dart';
import '../data/campus_data.dart';
import '../models/campus_models.dart';
import '../state/campus_controller.dart';
import '../theme/app_theme.dart';
import '../widgets/shared_widgets.dart';

class SplashScreen extends StatefulWidget {
  const SplashScreen({super.key});

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen>
    with SingleTickerProviderStateMixin {
  late final AnimationController _barCtrl;
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    _barCtrl = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 1400),
    )..repeat();

    _timer = Timer(const Duration(milliseconds: 1800), () {
      if (mounted) {
        context.read<CampusController>().setAuthStage(AuthStage.welcome);
      }
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    _barCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;

    return GestureDetector(
      onTap: () => context.read<CampusController>().setAuthStage(AuthStage.welcome),
      child: Scaffold(
        body: Stack(
          children: [
            Positioned(
              top: -64,
              right: -64,
              child: Container(
                width: 220,
                height: 220,
                decoration: BoxDecoration(
                  color: cs.primaryContainer.withValues(alpha: 0.75),
                  shape: BoxShape.circle,
                ),
              ),
            ),
            Positioned(
              bottom: -80,
              left: -80,
              child: Container(
                width: 260,
                height: 260,
                decoration: BoxDecoration(
                  color: cs.primaryContainer.withValues(alpha: 0.8),
                  shape: BoxShape.circle,
                ),
              ),
            ),
            SafeArea(
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 36),
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const SizedBox(height: 24),
                    Column(
                      children: [
                        Stack(
                          clipBehavior: Clip.none,
                          children: [
                            Container(
                              width: 96,
                              height: 96,
                              decoration: BoxDecoration(
                                color: cs.surface,
                                shape: BoxShape.circle,
                                border: Border.all(color: cs.primaryContainer, width: 4),
                                boxShadow: [
                                  BoxShadow(
                                    color: Colors.black.withValues(alpha: 0.06),
                                    blurRadius: 16,
                                    offset: const Offset(0, 6),
                                  ),
                                ],
                              ),
                              child: Icon(Icons.school_rounded, size: 44, color: cs.primary),
                            ),
                            Positioned(
                              top: -4,
                              right: -4,
                              child: Container(
                                width: 32,
                                height: 32,
                                decoration: BoxDecoration(
                                  color: cs.surface,
                                  shape: BoxShape.circle,
                                  border: Border.all(color: cs.outline),
                                ),
                                child: const Icon(
                                  Icons.wb_sunny_rounded,
                                  size: 16,
                                  color: AppColors.warning,
                                ),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 18),
                        Text(
                          SchoolInfo.platform,
                          style: tt.displaySmall?.copyWith(color: cs.primary),
                        ),
                        const SizedBox(height: 6),
                        Text(
                          'Learn, play, and shine together.',
                          style: tt.bodyMedium?.copyWith(fontWeight: FontWeight.w600),
                        ),
                      ],
                    ),
                    Column(
                      children: [
                        SizedBox(
                          width: 180,
                          child: ClipRRect(
                            borderRadius: BorderRadius.circular(99),
                            child: LinearProgressIndicator(
                              minHeight: 6,
                              backgroundColor: cs.primaryContainer,
                              color: cs.primary,
                            ),
                          ),
                        ),
                        const SizedBox(height: 10),
                        Text('Checking your school session...', style: tt.bodySmall),
                        const SizedBox(height: 20),
                        const Divider(),
                        const SizedBox(height: 10),
                        Row(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            Text('Powered by ', style: tt.bodySmall),
                            Text(SchoolInfo.vendor, style: tt.titleSmall),
                          ],
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class WelcomeScreen extends StatelessWidget {
  const WelcomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;

    return Scaffold(
      body: Stack(
        children: [
          Positioned(
            top: -56,
            left: -56,
            child: Container(
              width: 180,
              height: 180,
              decoration: BoxDecoration(
                color: cs.primaryContainer.withValues(alpha: 0.75),
                shape: BoxShape.circle,
              ),
            ),
          ),
          Positioned(
            top: -40,
            right: -48,
            child: Container(
              width: 150,
              height: 150,
              decoration: BoxDecoration(
                color: cs.primaryContainer.withValues(alpha: 0.8),
                shape: BoxShape.circle,
              ),
            ),
          ),
          SafeArea(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 20),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Row(
                        children: [
                          Container(
                            width: 40,
                            height: 40,
                            decoration: BoxDecoration(
                              color: cs.surface,
                              shape: BoxShape.circle,
                              border: Border.all(color: cs.primaryContainer, width: 2),
                            ),
                            child: Icon(Icons.school_rounded, size: 20, color: cs.primary),
                          ),
                          const SizedBox(width: 10),
                          Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(SchoolInfo.platform, style: tt.titleMedium),
                              Text('by ${SchoolInfo.vendor}', style: tt.bodySmall),
                            ],
                          ),
                        ],
                      ),
                      Text(
                        'Parents & Kids',
                        style: tt.labelMedium?.copyWith(color: cs.onPrimaryContainer),
                      ),
                    ],
                  ),
                  Column(
                    children: [
                      Stack(
                        clipBehavior: Clip.none,
                        children: [
                          Container(
                            width: 200,
                            height: 200,
                            decoration: BoxDecoration(
                              shape: BoxShape.circle,
                              color: cs.primaryContainer,
                              border: Border.all(color: cs.surface, width: 5),
                              boxShadow: [
                                BoxShadow(
                                  color: Colors.black.withValues(alpha: 0.08),
                                  blurRadius: 18,
                                  offset: const Offset(0, 8),
                                ),
                              ],
                            ),
                            clipBehavior: Clip.antiAlias,
                            child: Image.asset(
                              SchoolInfo.welcomeImage,
                              fit: BoxFit.cover,
                            ),
                          ),
                          Positioned(
                            top: -4,
                            right: -4,
                            child: Container(
                              width: 40,
                              height: 40,
                              decoration: BoxDecoration(
                                color: cs.surface,
                                shape: BoxShape.circle,
                                border: Border.all(color: cs.outline),
                              ),
                              child: const Icon(
                                Icons.wb_sunny_rounded,
                                size: 20,
                                color: AppColors.warning,
                              ),
                            ),
                          ),
                          Positioned(
                            bottom: 8,
                            left: -8,
                            child: Container(
                              width: 36,
                              height: 36,
                              decoration: BoxDecoration(
                                color: cs.surface,
                                shape: BoxShape.circle,
                                border: Border.all(color: cs.outline),
                              ),
                              child: Icon(
                                Icons.auto_awesome_rounded,
                                size: 18,
                                color: cs.primary,
                              ),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 24),
                      Text(
                        SchoolInfo.platform,
                        style: tt.displaySmall?.copyWith(color: cs.primary),
                      ),
                      const SizedBox(height: 6),
                      Text(
                        'Learn, play, and shine every school day',
                        textAlign: TextAlign.center,
                        style: tt.titleMedium,
                      ),
                      const SizedBox(height: 8),
                      Text(
                        'Attendance, homework, bus live view, and Brain Gym in one cheerful place.',
                        textAlign: TextAlign.center,
                        style: tt.bodyMedium,
                      ),
                      const SizedBox(height: 18),
                      Wrap(
                        spacing: 8,
                        runSpacing: 8,
                        alignment: WrapAlignment.center,
                        children: [
                          _FeatureTag(icon: Icons.fact_check_rounded, label: 'Attendance', color: cs.primary),
                          const _FeatureTag(icon: Icons.menu_book_rounded, label: 'Homework', color: AppColors.warning),
                          const _FeatureTag(icon: Icons.sports_esports_rounded, label: 'Brain Gym', color: AppColors.success),
                        ],
                      ),
                    ],
                  ),
                  Column(
                    children: [
                      SizedBox(
                        width: double.infinity,
                        child: FilledButton.icon(
                          onPressed: () =>
                              context.read<CampusController>().setAuthStage(AuthStage.login),
                          icon: const Text('Let’s Start'),
                          label: const Icon(Icons.arrow_forward_rounded, size: 20),
                          style: FilledButton.styleFrom(
                            padding: const EdgeInsets.symmetric(vertical: 16),
                            shape: const StadiumBorder(),
                            textStyle: tt.titleMedium,
                          ),
                        ),
                      ),
                      const SizedBox(height: 12),
                      Card(
                        child: Padding(
                          padding: const EdgeInsets.all(12),
                          child: Row(
                            children: [
                              CircleAvatar(
                                radius: 18,
                                backgroundColor: cs.primaryContainer,
                                child: Icon(
                                  Icons.support_agent_rounded,
                                  size: 18,
                                  color: cs.onPrimaryContainer,
                                ),
                              ),
                              const SizedBox(width: 10),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text('Need help signing in?', style: tt.labelMedium),
                                    Text('Contact your school office', style: tt.bodySmall),
                                  ],
                                ),
                              ),
                              FilledButton.tonal(
                                onPressed: () => showSchoolHelpSheet(context),
                                style: FilledButton.styleFrom(
                                  shape: const StadiumBorder(),
                                  padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
                                ),
                                child: const Text('Help'),
                              ),
                            ],
                          ),
                        ),
                      ),
                    ],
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

class _FeatureTag extends StatelessWidget {
  final IconData icon;
  final String label;
  final Color color;

  const _FeatureTag({required this.icon, required this.label, required this.color});

  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      decoration: BoxDecoration(
        color: cs.surface,
        borderRadius: BorderRadius.circular(99),
        border: Border.all(color: cs.outline),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 15, color: color),
          const SizedBox(width: 6),
          Text(label, style: Theme.of(context).textTheme.labelMedium),
        ],
      ),
    );
  }
}

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  late final TextEditingController _idCtrl;
  late final TextEditingController _phoneCtrl;
  String? _error;

  @override
  void initState() {
    super.initState();
    final ctrl = context.read<CampusController>();
    _idCtrl = TextEditingController(text: ctrl.schoolId);
    _phoneCtrl = TextEditingController(text: ctrl.phone);
  }

  @override
  void dispose() {
    _idCtrl.dispose();
    _phoneCtrl.dispose();
    super.dispose();
  }

  void _submit() {
    final id = _idCtrl.text.trim();
    final phone = _phoneCtrl.text.trim();
    final digits = phone.replaceAll(RegExp(r'\D'), '');
    if (id.length < 4) {
      setState(() => _error = 'Please enter your School ID (e.g. 24KR007).');
      return;
    }
    if (digits.length < 10) {
      setState(() => _error = 'Please enter a valid 10-digit WhatsApp number.');
      return;
    }
    final ctrl = context.read<CampusController>();
    ctrl.setLoginCredentials(id, phone);
    ctrl.setAuthStage(AuthStage.otp);
  }

  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;

    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  IconButton.outlined(
                    onPressed: () =>
                        context.read<CampusController>().setAuthStage(AuthStage.welcome),
                    icon: const Icon(Icons.arrow_back_rounded),
                  ),
                  Text('Powered by ${SchoolInfo.vendor}', style: tt.bodySmall),
                ],
              ),
              Column(
                children: [
                  Card(
                    child: Padding(
                      padding: const EdgeInsets.all(14),
                      child: Row(
                        children: [
                          CircleAvatar(
                            radius: 24,
                            backgroundColor: cs.primaryContainer,
                            backgroundImage: const AssetImage(SchoolInfo.crestImage),
                          ),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(SchoolInfo.name, style: tt.titleMedium),
                                Text('${SchoolInfo.session} · Bengaluru', style: tt.bodySmall),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(height: 16),
                  Card(
                    child: Padding(
                      padding: const EdgeInsets.all(20),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Welcome back',
                            style: tt.headlineMedium?.copyWith(color: cs.primary),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            'Sign in with your School ID and registered WhatsApp number.',
                            style: tt.bodyMedium,
                          ),
                          const SizedBox(height: 20),
                          Text('School ID', style: tt.labelMedium),
                          const SizedBox(height: 6),
                          TextField(
                            controller: _idCtrl,
                            decoration: const InputDecoration(
                              hintText: 'e.g. 24KR007',
                              prefixIcon: Icon(Icons.badge_outlined),
                            ),
                            onChanged: (_) => setState(() => _error = null),
                          ),
                          const SizedBox(height: 14),
                          Text('WhatsApp Number', style: tt.labelMedium),
                          const SizedBox(height: 6),
                          TextField(
                            controller: _phoneCtrl,
                            keyboardType: TextInputType.phone,
                            decoration: const InputDecoration(
                              hintText: 'e.g. +91 98765 43210',
                              prefixIcon: Icon(Icons.call_outlined),
                            ),
                            onChanged: (_) => setState(() => _error = null),
                          ),
                          if (_error != null) ...[
                            const SizedBox(height: 10),
                            Text(
                              _error!,
                              style: tt.bodySmall?.copyWith(color: AppColors.error),
                            ),
                          ],
                          const SizedBox(height: 20),
                          SizedBox(
                            width: double.infinity,
                            child: FilledButton(
                              onPressed: _submit,
                              style: FilledButton.styleFrom(
                                padding: const EdgeInsets.symmetric(vertical: 15),
                                shape: const StadiumBorder(),
                                textStyle: tt.titleMedium,
                              ),
                              child: const Text('Sign In'),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
              Text(
                'First time here? Ask your school office to activate your account.',
                textAlign: TextAlign.center,
                style: tt.bodySmall,
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class OtpScreen extends StatefulWidget {
  const OtpScreen({super.key});

  @override
  State<OtpScreen> createState() => _OtpScreenState();
}

class _OtpScreenState extends State<OtpScreen> {
  final List<TextEditingController> _boxes = [
    TextEditingController(text: '4'),
    TextEditingController(text: '8'),
    TextEditingController(text: '2'),
    TextEditingController(),
    TextEditingController(),
    TextEditingController(),
  ];
  final List<FocusNode> _nodes = List.generate(6, (_) => FocusNode());
  int _secondsLeft = 42;
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    _startTimer();
  }

  void _startTimer() {
    _timer?.cancel();
    _secondsLeft = 42;
    _timer = Timer.periodic(const Duration(seconds: 1), (t) {
      if (!mounted) return;
      if (_secondsLeft <= 1) {
        t.cancel();
        setState(() => _secondsLeft = 0);
      } else {
        setState(() => _secondsLeft--);
      }
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    for (final c in _boxes) {
      c.dispose();
    }
    for (final n in _nodes) {
      n.dispose();
    }
    super.dispose();
  }

  void _verify() {
    context.read<CampusController>().setAuthStage(AuthStage.authenticated);
    showAppToast(context, 'Welcome back to KG Campus');
  }

  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;
    final phone = context.watch<CampusController>().phone;

    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  IconButton.outlined(
                    onPressed: () =>
                        context.read<CampusController>().setAuthStage(AuthStage.login),
                    icon: const Icon(Icons.arrow_back_rounded),
                  ),
                  Row(
                    children: [
                      ClipRRect(
                        borderRadius: BorderRadius.circular(6),
                        child: Image.asset(
                          SchoolInfo.crestImage,
                          width: 28,
                          height: 28,
                          fit: BoxFit.cover,
                        ),
                      ),
                      const SizedBox(width: 8),
                      Text(SchoolInfo.name, style: tt.labelMedium),
                    ],
                  ),
                ],
              ),
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Container(
                        width: 48,
                        height: 48,
                        decoration: BoxDecoration(
                          color: cs.primaryContainer,
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: Icon(Icons.verified_user_rounded, color: cs.onPrimaryContainer),
                      ),
                      const SizedBox(height: 18),
                      Text('Enter verification code', style: tt.headlineMedium),
                      const SizedBox(height: 6),
                      Text('We sent a 6-digit OTP to $phone.', style: tt.bodyMedium),
                      const SizedBox(height: 20),
                      Row(
                        children: List.generate(6, (i) {
                          return Expanded(
                            child: Padding(
                              padding: EdgeInsets.only(right: i == 5 ? 0 : 8),
                              child: TextField(
                                controller: _boxes[i],
                                focusNode: _nodes[i],
                                textAlign: TextAlign.center,
                                keyboardType: TextInputType.number,
                                inputFormatters: [
                                  FilteringTextInputFormatter.digitsOnly,
                                  LengthLimitingTextInputFormatter(1),
                                ],
                                style: tt.titleMedium,
                                decoration: const InputDecoration(
                                  contentPadding: EdgeInsets.symmetric(vertical: 12),
                                ),
                                onChanged: (val) {
                                  if (val.isNotEmpty && i < 5) {
                                    _nodes[i + 1].requestFocus();
                                  }
                                },
                              ),
                            ),
                          );
                        }),
                      ),
                      const SizedBox(height: 14),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Text("Didn't receive the code?", style: tt.bodySmall),
                          if (_secondsLeft > 0)
                            Text(
                              'Resend in 00:${_secondsLeft.toString().padLeft(2, '0')}',
                              style: tt.labelMedium?.copyWith(color: cs.primary),
                            )
                          else
                            TextButton(
                              onPressed: () {
                                _startTimer();
                                showAppToast(context, 'New OTP sent to WhatsApp');
                              },
                              child: const Text('Resend code'),
                            ),
                        ],
                      ),
                      const SizedBox(height: 16),
                      SizedBox(
                        width: double.infinity,
                        child: FilledButton(
                          onPressed: _verify,
                          style: FilledButton.styleFrom(
                            padding: const EdgeInsets.symmetric(vertical: 15),
                            shape: const StadiumBorder(),
                          ),
                          child: const Text('Verify & Continue'),
                        ),
                      ),
                      const SizedBox(height: 12),
                      const Divider(),
                      Center(
                        child: TextButton.icon(
                          onPressed: () =>
                              context.read<CampusController>().setAuthStage(AuthStage.login),
                          icon: const Icon(Icons.edit_rounded, size: 16),
                          label: const Text('Change mobile number'),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              Text('${SchoolInfo.platform} · ${SchoolInfo.vendor}', style: tt.bodySmall),
            ],
          ),
        ),
      ),
    );
  }
}

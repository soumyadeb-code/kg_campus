import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../data/campus_data.dart';
import '../state/campus_controller.dart';
import '../widgets/shared_widgets.dart';

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  void _openIdCardModal(BuildContext context) {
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
              children: [
                Container(
                  width: double.infinity,
                  padding: const EdgeInsets.all(18),
                  decoration: BoxDecoration(
                    color: cs.primary,
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Column(
                    children: [
                      Row(
                        children: [
                          ClipRRect(
                            borderRadius: BorderRadius.circular(10),
                            child: Image.asset(
                              SchoolInfo.crestImage,
                              width: 38,
                              height: 38,
                              fit: BoxFit.cover,
                            ),
                          ),
                          const SizedBox(width: 10),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  SchoolInfo.name,
                                  style: tt.titleSmall?.copyWith(
                                    color: Colors.white,
                                  ),
                                ),
                                Text(
                                  'Student Identity · ${stu.session}',
                                  style: tt.bodySmall?.copyWith(
                                    color: Colors.white.withValues(alpha: 0.85),
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 16),
                      CircleAvatar(
                        radius: 36,
                        backgroundColor: Colors.white,
                        child: CircleAvatar(
                          radius: 33,
                          backgroundImage: AssetImage(stu.avatarAsset),
                        ),
                      ),
                      const SizedBox(height: 10),
                      Text(
                        stu.name,
                        style: tt.headlineSmall?.copyWith(color: Colors.white),
                      ),
                      Text(
                        '${stu.shortClass} · Roll No. ${stu.rollNo}',
                        style: tt.bodySmall?.copyWith(
                          color: Colors.white.withValues(alpha: 0.9),
                        ),
                      ),
                      const SizedBox(height: 14),
                      Container(
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color: Colors.white.withValues(alpha: 0.16),
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.spaceAround,
                          children: [
                            _IdMeta(label: 'Adm No.', value: stu.admissionNo),
                            _IdMeta(label: 'DOB', value: stu.dob),
                            _IdMeta(label: 'Blood', value: stu.bloodGroup),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton.icon(
                    onPressed: () {
                      Navigator.pop(ctx);
                      showAppToast(
                        context,
                        '${stu.firstName} ID Card saved to device',
                      );
                    },
                    icon: const Icon(Icons.download_rounded, size: 18),
                    label: const Text('Save Student ID Card'),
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

  void _openSettingsSheet(BuildContext context) {
    showModalBottomSheet<void>(
      context: context,
      showDragHandle: true,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) {
        return Consumer<CampusController>(
          builder: (ctx, ctrl, _) {
            final tt = Theme.of(ctx).textTheme;
            return SafeArea(
              child: Padding(
                padding: const EdgeInsets.fromLTRB(20, 0, 20, 24),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Settings & Preferences', style: tt.titleMedium),
                    const SizedBox(height: 4),
                    Text(
                      'Appearance and school alert preferences',
                      style: tt.bodySmall,
                    ),
                    const SizedBox(height: 12),
                    SwitchListTile(
                      contentPadding: EdgeInsets.zero,
                      secondary: const Icon(Icons.dark_mode_rounded),
                      title: const Text('Dark Mode'),
                      subtitle: const Text('Easier on the eyes at night'),
                      value: ctrl.darkMode,
                      onChanged: ctrl.toggleDarkMode,
                    ),
                    const Divider(),
                    SwitchListTile(
                      contentPadding: EdgeInsets.zero,
                      secondary: const Icon(Icons.edit_note_rounded),
                      title: const Text('Homework Alerts'),
                      value: ctrl.homeworkAlerts,
                      onChanged: (v) => ctrl.updatePref('homework', v),
                    ),
                    SwitchListTile(
                      contentPadding: EdgeInsets.zero,
                      secondary: const Icon(Icons.directions_bus_rounded),
                      title: const Text('Bus ETA Alerts'),
                      value: ctrl.busEtaAlerts,
                      onChanged: (v) => ctrl.updatePref('bus', v),
                    ),
                    SwitchListTile(
                      contentPadding: EdgeInsets.zero,
                      secondary: const Icon(Icons.receipt_long_rounded),
                      title: const Text('Fee Reminders'),
                      value: ctrl.feeReminders,
                      onChanged: (v) => ctrl.updatePref('fees', v),
                    ),
                    SwitchListTile(
                      contentPadding: EdgeInsets.zero,
                      secondary: const Icon(Icons.campaign_rounded),
                      title: const Text('Circular Updates'),
                      value: ctrl.circularUpdates,
                      onChanged: (v) => ctrl.updatePref('circular', v),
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
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text('Profile', style: tt.headlineMedium),
              TextButton.icon(
                onPressed: () => showChildSwitcherSheet(context),
                icon: const Icon(Icons.swap_horiz_rounded, size: 18),
                label: const Text('Switch Child'),
              ),
            ],
          ),
          const SizedBox(height: 12),

          // Student Identity Card
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                children: [
                  Row(
                    children: [
                      CircleAvatar(
                        radius: 30,
                        backgroundImage: AssetImage(stu.avatarAsset),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(stu.name, style: tt.titleMedium),
                            const SizedBox(height: 2),
                            Text(
                              '${stu.shortClass} · Roll ${stu.rollNo}',
                              style: tt.bodyMedium,
                            ),
                            Text(
                              'Admission: ${stu.admissionNo}',
                              style: tt.bodySmall,
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 14),
                  Row(
                    children: [
                      Expanded(
                        child: _ProfileChip(
                          label: 'DOB',
                          value: stu.dob,
                        ),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: _ProfileChip(
                          label: 'Blood Group',
                          value: stu.bloodGroup,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  SizedBox(
                    width: double.infinity,
                    child: OutlinedButton.icon(
                      onPressed: () => _openIdCardModal(context),
                      icon: const Icon(Icons.badge_rounded, size: 18),
                      label: const Text('View Student ID Card'),
                      style: OutlinedButton.styleFrom(
                        padding: const EdgeInsets.symmetric(vertical: 11),
                        shape: const StadiumBorder(),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),

          // Parent & Contact Card
          Card(
            child: Column(
              children: [
                ListTile(
                  leading: Icon(Icons.family_restroom_rounded, color: cs.primary),
                  title: Text('Parent / Guardian', style: tt.bodySmall),
                  subtitle: Text(stu.parentName, style: tt.titleSmall),
                ),
                const Divider(),
                ListTile(
                  leading: Icon(Icons.call_rounded, color: cs.primary),
                  title: Text('Primary Contact', style: tt.bodySmall),
                  subtitle: Text(stu.parentPhone, style: tt.titleSmall),
                ),
                const Divider(),
                ListTile(
                  leading: Icon(Icons.emergency_rounded, color: cs.error),
                  title: Text('Emergency Contact', style: tt.bodySmall),
                  subtitle: Text(stu.emergencyPhone, style: tt.titleSmall),
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),

          // School Info Card
          Card(
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Row(
                children: [
                  ClipRRect(
                    borderRadius: BorderRadius.circular(12),
                    child: Image.asset(
                      SchoolInfo.crestImage,
                      width: 48,
                      height: 48,
                      fit: BoxFit.cover,
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(SchoolInfo.name, style: tt.titleSmall),
                        const SizedBox(height: 2),
                        Text(SchoolInfo.location, style: tt.bodySmall),
                        Text(
                          '${SchoolInfo.platform} · ${SchoolInfo.session}',
                          style: tt.bodySmall?.copyWith(color: cs.primary),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),

          // Account Menu Card
          Card(
            child: Column(
              children: [
                ListTile(
                  leading: Icon(Icons.settings_rounded, color: cs.primary),
                  title: const Text('Settings & Preferences'),
                  subtitle: const Text('Dark mode & notifications'),
                  trailing: const Icon(Icons.chevron_right_rounded),
                  onTap: () => _openSettingsSheet(context),
                ),
                const Divider(),
                ListTile(
                  leading: Icon(Icons.support_agent_rounded, color: cs.primary),
                  title: const Text('Help & School Support'),
                  subtitle: const Text('Office timings, phone & email'),
                  trailing: const Icon(Icons.chevron_right_rounded),
                  onTap: () => showSchoolHelpSheet(context),
                ),
                const Divider(),
                ListTile(
                  leading: Icon(Icons.logout_rounded, color: cs.error),
                  title: Text(
                    'Logout',
                    style: tt.bodyLarge?.copyWith(color: cs.error),
                  ),
                  onTap: () {
                    ctrl.logout();
                    showAppToast(context, 'Signed out safely');
                  },
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _ProfileChip extends StatelessWidget {
  final String label;
  final String value;

  const _ProfileChip({required this.label, required this.value});

  @override
  Widget build(BuildContext context) {
    final cs = Theme.of(context).colorScheme;
    final tt = Theme.of(context).textTheme;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      decoration: BoxDecoration(
        color: cs.surfaceContainerHighest,
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, style: tt.bodySmall?.copyWith(fontSize: 11)),
          const SizedBox(height: 2),
          Text(value, style: tt.titleSmall),
        ],
      ),
    );
  }
}

class _IdMeta extends StatelessWidget {
  final String label;
  final String value;

  const _IdMeta({required this.label, required this.value});

  @override
  Widget build(BuildContext context) {
    final tt = Theme.of(context).textTheme;
    return Column(
      children: [
        Text(
          label,
          style: tt.bodySmall?.copyWith(
            color: Colors.white.withValues(alpha: 0.8),
            fontSize: 11,
          ),
        ),
        const SizedBox(height: 2),
        Text(
          value,
          style: tt.labelMedium?.copyWith(color: Colors.white),
        ),
      ],
    );
  }
}

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'models/campus_models.dart';
import 'screens/academics_screen.dart';
import 'screens/auth_screens.dart';
import 'screens/games_screen.dart';
import 'screens/home_screen.dart';
import 'screens/profile_screen.dart';
import 'state/campus_controller.dart';
import 'theme/app_theme.dart';

void main() {
  runApp(
    ChangeNotifierProvider(
      create: (_) => CampusController(),
      child: const KgCampusApp(),
    ),
  );
}

class KgCampusApp extends StatelessWidget {
  const KgCampusApp({super.key});

  @override
  Widget build(BuildContext context) {
    final ctrl = context.watch<CampusController>();

    return MaterialApp(
      title: 'KG Campus',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.light(),
      darkTheme: AppTheme.dark(),
      themeMode: ctrl.darkMode ? ThemeMode.dark : ThemeMode.light,
      home: switch (ctrl.authStage) {
        AuthStage.splash => const SplashScreen(),
        AuthStage.welcome => const WelcomeScreen(),
        AuthStage.login => const LoginScreen(),
        AuthStage.otp => const OtpScreen(),
        AuthStage.authenticated => const AppShell(),
      },
    );
  }
}

class AppShell extends StatelessWidget {
  const AppShell({super.key});

  @override
  Widget build(BuildContext context) {
    final ctrl = context.watch<CampusController>();

    final screens = const [
      HomeScreen(),
      AcademicsScreen(),
      GamesScreen(),
      ProfileScreen(),
    ];

    return Scaffold(
      body: IndexedStack(
        index: ctrl.tabIndex,
        children: screens,
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: ctrl.tabIndex,
        onDestinationSelected: ctrl.setTabIndex,
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.home_outlined),
            selectedIcon: Icon(Icons.home_rounded),
            label: 'Home',
          ),
          NavigationDestination(
            icon: Icon(Icons.menu_book_outlined),
            selectedIcon: Icon(Icons.menu_book_rounded),
            label: 'Academics',
          ),
          NavigationDestination(
            icon: Icon(Icons.sports_esports_outlined),
            selectedIcon: Icon(Icons.sports_esports_rounded),
            label: 'Games',
          ),
          NavigationDestination(
            icon: Icon(Icons.person_outline_rounded),
            selectedIcon: Icon(Icons.person_rounded),
            label: 'Profile',
          ),
        ],
      ),
    );
  }
}

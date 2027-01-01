# KG Campus (Flutter)

A complete Material 3 Flutter implementation of the **KG Campus** parent & student school companion by **ShikshaDuar**.

## Screens Included

- **Onboarding & Auth**: Splash Screen, Welcome Screen (with School Office Help sheet), Login Screen (School ID + WhatsApp Number), OTP Verification (6-box input + resend countdown)
- **Main Tabs**:
  - **Home**: Student header with Switch Child modal, live unread notice badge, School & Transport schedule, Class Position/Points Hero card with shareable Achievement Poster sheet, Daily Overview, Quick Access (with live bus route map & stops sheet), Today's Classes, Latest Updates
  - **Academics**: Weekly progress banner, Homework (with submission toggle), Topic Cover, Timetable (Mon–Fri tabs), Subjects, Exams & Results, Growth Report (5-year histogram & Class IV vs V subject comparison charts), Digital Library
  - **Games (Brain Gym)**: Playable Quick Math Sprint & Memory Match awarding live points
  - **Profile**: Switch Child, Digital Student ID card sheet, Settings & Preferences (with real Light/Dark mode toggle and notification switches), Help & Support, Logout
- **Additional Screens**: Notices Dashboard (category filters + Mark Read synced with Home bell), Fees & Payments (dynamic totals, filters, checkout sheet with advance credit toggle, receipt viewer), Attendance Calendar (January 2027)

## Getting Started

1. Make sure Flutter 3.19+ is installed (`flutter doctor`).
2. From this directory:

```bash
cd flutter_app
flutter pub get
flutter run
```

To generate platform folders (`android/`, `ios/`, `web/`) if opening freshly:

```bash
flutter create .
flutter pub get
flutter run
```

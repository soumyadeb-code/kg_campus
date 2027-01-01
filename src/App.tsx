/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CampusProvider, useCampus } from './context/CampusContext';
import { AppShell } from './components/layout/AppShell';
import { SplashScreen } from './components/auth/SplashScreen';
import { WelcomeScreen } from './components/auth/WelcomeScreen';
import { LoginScreen } from './components/auth/LoginScreen';
import { OtpScreen } from './components/auth/OtpScreen';
import { HomeDashboard } from './components/home/HomeDashboard';
import { AcademicsDashboard } from './components/academics/AcademicsDashboard';
import { ResultsDashboard } from './components/academics/ResultsDashboard';
import { GrowthReport } from './components/academics/GrowthReport';
import {
  HomeworkView,
  LibraryView,
  SubjectsView,
  TimetableView,
  TopicsView,
} from './components/academics/AcademicSubViews';
import { FeesDashboard } from './components/fees/FeesDashboard';
import { NoticeDashboard } from './components/notices/NoticeDashboard';
import { AttendanceView } from './components/attendance/AttendanceView';
import { GamesDashboard } from './components/games/GamesDashboard';
import { ProfileDashboard } from './components/profile/ProfileDashboard';

function CampusRouter() {
  const { authStage, route } = useCampus();

  if (authStage === 'splash') return <SplashScreen />;
  if (authStage === 'welcome') return <WelcomeScreen />;
  if (authStage === 'login') return <LoginScreen />;
  if (authStage === 'otp') return <OtpScreen />;

  const renderRoute = () => {
    switch (route) {
      case 'home':
        return <HomeDashboard />;
      case 'academics':
        return <AcademicsDashboard />;
      case 'fees':
        return <FeesDashboard />;
      case 'notices':
        return <NoticeDashboard />;
      case 'results':
        return <ResultsDashboard />;
      case 'growth':
        return <GrowthReport />;
      case 'attendance':
        return <AttendanceView />;
      case 'homework':
        return <HomeworkView />;
      case 'topics':
        return <TopicsView />;
      case 'timetable':
        return <TimetableView />;
      case 'subjects':
        return <SubjectsView />;
      case 'library':
        return <LibraryView />;
      case 'games':
        return <GamesDashboard />;
      case 'profile':
        return <ProfileDashboard />;
      default:
        return <HomeDashboard />;
    }
  };

  return <AppShell>{renderRoute()}</AppShell>;
}

export default function App() {
  return (
    <CampusProvider>
      <CampusRouter />
    </CampusProvider>
  );
}

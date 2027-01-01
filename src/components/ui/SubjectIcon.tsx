import {
  BookOpen,
  Calculator,
  FlaskConical,
  Globe2,
  Languages,
  Music,
  Palette,
  Trophy,
} from 'lucide-react';
import type { ClassPeriod } from '../../types/campus';

interface SubjectIconProps {
  icon: ClassPeriod['icon'];
  className?: string;
}

export function SubjectIcon({ icon, className = 'w-5 h-5' }: SubjectIconProps) {
  switch (icon) {
    case 'calculate':
      return <Calculator className={className} aria-hidden="true" />;
    case 'science':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'languages':
      return <Languages className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe2 className={className} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} aria-hidden="true" />;
    case 'music':
      return <Music className={className} aria-hidden="true" />;
    case 'trophy':
      return <Trophy className={className} aria-hidden="true" />;
    default:
      return <BookOpen className={className} aria-hidden="true" />;
  }
}

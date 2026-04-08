import { useCalendar } from '@/hooks/useCalendar';
import HeroImage from './HeroImage';
import CalendarGrid from './CalendarGrid';
import NotesPanel from './NotesPanel';
import ThemeToggle from './ThemeToggle';

export default function Calendar() {
  const cal = useCalendar();

  return (
    <div className="min-h-screen bg-background">
      <div className="space-y-0">
        {/* Theme toggle - absolute positioned */}
        <div className="absolute top-4 right-4 z-20">
          <ThemeToggle />
        </div>

        {/* Hero - no rounding, full width */}
        <HeroImage
          month={cal.month}
          year={cal.year}
          onPrev={cal.goPrev}
          onNext={cal.goNext}
          onToday={cal.goToday}
        />

        {/* Bottom split */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
          {/* Notes - left on desktop, bottom on mobile */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            <NotesPanel
              monthKey={cal.monthKey}
              month={cal.month}
              range={cal.range}
            />
          </div>
          {/* Calendar - right on desktop, top on mobile */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            <CalendarGrid
              days={cal.days}
              month={cal.month}
              year={cal.year}
              range={cal.range}
              onDayClick={cal.handleDayClick}
              onDayHover={cal.setHoverDate}
              onClearRange={cal.clearRange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

import { memo } from 'react';
import { motion } from 'framer-motion';
import { getHoliday } from '@/lib/holidays';
import type { DayInfo } from '@/hooks/useCalendar';

interface Props {
  day: DayInfo;
  month: number;
  onClick: (dateStr: string) => void;
  onHover: (dateStr: string | null) => void;
}

const DayCell = memo(function DayCell({ day, month, onClick, onHover }: Props) {
  const holiday = day.isCurrentMonth ? getHoliday(month, day.day) : undefined;
  const isEndpoint = day.isStart || day.isEnd;
  const hasRange = day.isInRange || day.isInHoverRange;

  return (
    <motion.button
      onClick={() => onClick(day.dateStr)}
      onMouseEnter={() => onHover(day.dateStr)}
      onMouseLeave={() => onHover(null)}
      className={`
        relative flex flex-col items-center justify-center
        h-10 lg:h-11 rounded-lg text-sm font-medium transition-colors duration-150
        ${!day.isCurrentMonth ? 'text-cal-trailing' : 'text-foreground'}
        ${hasRange && !isEndpoint ? 'bg-cal-range-bg' : ''}
        ${isEndpoint ? 'bg-cal-range text-accent-foreground font-semibold' : ''}
        ${!isEndpoint && !hasRange && day.isCurrentMonth ? 'hover:bg-cal-hover' : ''}
      `}
      whileTap={{ scale: 0.92 }}
    >
      {day.isToday && !isEndpoint && (
        <span className="absolute inset-0 rounded-lg border-2 border-cal-today pointer-events-none" />
      )}
      <span>{day.day}</span>
      {holiday && (
        <span className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-cal-holiday" />
      )}
    </motion.button>
  );
});

export default DayCell;

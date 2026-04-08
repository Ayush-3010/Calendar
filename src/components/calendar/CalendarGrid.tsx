import { AnimatePresence, motion } from 'framer-motion';
import DayCell from './DayCell';
import type { DayInfo } from '@/hooks/useCalendar';
import type { DateRange } from '@/lib/localStorage';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface Props {
  days: DayInfo[];
  month: number;
  year: number;
  range: DateRange | null;
  onDayClick: (dateStr: string) => void;
  onDayHover: (dateStr: string | null) => void;
  onClearRange: () => void;
}

export default function CalendarGrid({ days, month, year, range, onDayClick, onDayHover, onClearRange }: Props) {
  return (
    <div className="bg-card p-4 lg:p-6 flex flex-col h-full border-l border-border/30">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-heading font-semibold text-muted-foreground uppercase tracking-wider">Calendar</h2>
        {range && range.start !== range.end && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={onClearRange}
            className="text-xs text-accent hover:text-accent/80 font-medium transition-colors"
          >
            Clear selection
          </motion.button>
        )}
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {WEEKDAYS.map(d => (
          <div key={d} className="text-center text-xs font-medium text-muted-foreground py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${year}-${month}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-7 gap-1 flex-1"
        >
          {days.map(day => (
            <DayCell
              key={day.dateStr}
              day={day}
              month={month}
              onClick={onDayClick}
              onHover={onDayHover}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Range info */}
      {range && range.start !== range.end && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-3 pt-3 border-t border-border/50"
        >
          <p className="text-xs text-muted-foreground">
            Selected: <span className="text-foreground font-medium">{range.start}</span>
            {' → '}
            <span className="text-foreground font-medium">{range.end}</span>
          </p>
        </motion.div>
      )}
    </div>
  );
}

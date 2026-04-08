import { useState, useMemo, useCallback, useEffect } from 'react';
import { getRange, saveRange, type DateRange } from '@/lib/localStorage';

function toDateStr(y: number, m: number, d: number): string {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export interface DayInfo {
  date: Date;
  dateStr: string;
  day: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isStart: boolean;
  isEnd: boolean;
  isInRange: boolean;
  isInHoverRange: boolean;
}

export function useCalendar() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [range, setRange] = useState<DateRange | null>(getRange);
  const [selecting, setSelecting] = useState<string | null>(null);
  const [hoverDate, setHoverDate] = useState<string | null>(null);

  useEffect(() => { saveRange(range); }, [range]);

  const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`;

  const goNext = useCallback(() => {
    setMonth(prev => {
      if (prev === 11) { setYear(y => y + 1); return 0; }
      return prev + 1;
    });
  }, []);

  const goPrev = useCallback(() => {
    setMonth(prev => {
      if (prev === 0) { setYear(y => y - 1); return 11; }
      return prev - 1;
    });
  }, []);

  const goToday = useCallback(() => {
    setYear(today.getFullYear());
    setMonth(today.getMonth());
  }, []);

  const handleDayClick = useCallback((dateStr: string) => {
    if (!selecting) {
      setSelecting(dateStr);
      setRange({ start: dateStr, end: dateStr });
    } else {
      const start = selecting;
      if (dateStr < start) {
        setRange({ start: dateStr, end: start });
      } else {
        setRange({ start, end: dateStr });
      }
      setSelecting(null);
      setHoverDate(null);
    }
  }, [selecting]);

  const clearRange = useCallback(() => {
    setRange(null);
    setSelecting(null);
    setHoverDate(null);
  }, []);

  const days = useMemo((): DayInfo[] => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    const todayStr = toDateStr(today.getFullYear(), today.getMonth(), today.getDate());

    const result: DayInfo[] = [];

    // Leading days from prev month
    for (let i = firstDay - 1; i >= 0; i--) {
      const d = daysInPrevMonth - i;
      const prevM = month === 0 ? 11 : month - 1;
      const prevY = month === 0 ? year - 1 : year;
      const dateStr = toDateStr(prevY, prevM, d);
      result.push(buildDay(new Date(prevY, prevM, d), dateStr, d, false, todayStr));
    }

    // Current month
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = toDateStr(year, month, d);
      result.push(buildDay(new Date(year, month, d), dateStr, d, true, todayStr));
    }

    // Trailing days
    const remaining = 42 - result.length;
    for (let d = 1; d <= remaining; d++) {
      const nextM = month === 11 ? 0 : month + 1;
      const nextY = month === 11 ? year + 1 : year;
      const dateStr = toDateStr(nextY, nextM, d);
      result.push(buildDay(new Date(nextY, nextM, d), dateStr, d, false, todayStr));
    }

    return result;

    function buildDay(date: Date, dateStr: string, day: number, isCurrentMonth: boolean, todayStr: string): DayInfo {
      const isStart = range?.start === dateStr;
      const isEnd = range?.end === dateStr;
      const isInRange = !!(range && dateStr > range.start && dateStr < range.end);

      let isInHoverRange = false;
      if (selecting && hoverDate && isCurrentMonth) {
        const hStart = selecting < hoverDate ? selecting : hoverDate;
        const hEnd = selecting < hoverDate ? hoverDate : selecting;
        isInHoverRange = dateStr >= hStart && dateStr <= hEnd;
      }

      return { date, dateStr, day, isCurrentMonth, isToday: dateStr === todayStr, isStart, isEnd, isInRange, isInHoverRange };
    }
  }, [year, month, range, selecting, hoverDate]);

  return {
    year, month, monthKey, days, range, selecting,
    goNext, goPrev, goToday, handleDayClick, clearRange,
    setHoverDate,
  };
}

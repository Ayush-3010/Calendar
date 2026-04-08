export interface DateRange {
  start: string;
  end: string;
}
export interface CalendarNote {
  id: string;
  text: string;
  monthKey: string;
  range?: DateRange;
  createdAt: string;
}
const NOTES_KEY = 'wall-calendar-notes';
const RANGE_KEY = 'wall-calendar-range';
const THEME_KEY = 'wall-calendar-theme';
export function getNotes(): CalendarNote[] {
  try {
    return JSON.parse(localStorage.getItem(NOTES_KEY) || '[]');
  } catch { return []; }
}
export function saveNotes(notes: CalendarNote[]) {
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}
export function getNotesForMonth(monthKey: string): CalendarNote[] {
  return getNotes().filter(n => n.monthKey === monthKey);
}
export function addNote(note: CalendarNote) {
  const notes = getNotes();
  notes.push(note);
  saveNotes(notes);
}
export function deleteNote(id: string) {
  saveNotes(getNotes().filter(n => n.id !== id));
}
export function getRange(): DateRange | null {
  try {
    const raw = localStorage.getItem(RANGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

export function saveRange(range: DateRange | null) {
  if (range) localStorage.setItem(RANGE_KEY, JSON.stringify(range));
  else localStorage.removeItem(RANGE_KEY);
}

export function getTheme(): 'light' | 'dark' {
  return (localStorage.getItem(THEME_KEY) as 'light' | 'dark') || 'light';
}

export function saveTheme(theme: 'light' | 'dark') {
  localStorage.setItem(THEME_KEY, theme);
}

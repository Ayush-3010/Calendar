import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, StickyNote } from 'lucide-react';
import { getNotesForMonth, addNote, deleteNote, type CalendarNote, type DateRange } from '@/lib/localStorage';
import { monthNames } from '@/lib/monthImages';

interface Props {
  monthKey: string;
  month: number;
  range: DateRange | null;
}

export default function NotesPanel({ monthKey, month, range }: Props) {
  const [notes, setNotes] = useState<CalendarNote[]>([]);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);

  const refresh = useCallback(() => setNotes(getNotesForMonth(monthKey)), [monthKey]);
  useEffect(() => { refresh(); }, [refresh]);

  const handleSave = () => {
    if (!text.trim()) return;
    const note: CalendarNote = {
      id: crypto.randomUUID(),
      text: text.trim(),
      monthKey,
      range: range && range.start !== range.end ? range : undefined,
      createdAt: new Date().toISOString(),
    };
    addNote(note);
    setText('');
    refresh();
  };

  const handleDelete = (id: string) => {
    if (deleting === id) {
      deleteNote(id);
      setDeleting(null);
      refresh();
    } else {
      setDeleting(id);
      setTimeout(() => setDeleting(null), 3000);
    }
  };

  return (
    <div className="bg-card p-4 lg:p-6 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <StickyNote size={16} className="text-accent" />
        <h2 className="text-sm font-heading font-semibold text-muted-foreground uppercase tracking-wider">
          {monthNames[month]} Notes
        </h2>
      </div>

      {/* Note input */}
      <div className="mb-4 space-y-2">
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder={range && range.start !== range.end
            ? `Note for ${range.start} → ${range.end}...`
            : `Add a note for ${monthNames[month]}...`
          }
          className="w-full h-20 resize-none rounded-xl bg-secondary/60 border border-border/50 p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 transition-shadow"
        />
        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.02 }}
          onClick={handleSave}
          disabled={!text.trim()}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-accent-foreground text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
        >
          <Plus size={14} />
          Save Note
        </motion.button>
      </div>

      {/* Notes list */}
      <div className="flex-1 overflow-y-auto space-y-2 min-h-0">
        <AnimatePresence>
          {notes.length === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-muted-foreground italic text-center py-6"
            >
              No notes yet
            </motion.p>
          )}
          {notes.map(note => (
            <motion.div
              key={note.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20, height: 0 }}
              className="group relative p-3 rounded-xl bg-secondary/40 border border-border/30"
            >
              {note.range && (
                <p className="text-[10px] text-accent font-medium mb-1">
                  {note.range.start} → {note.range.end}
                </p>
              )}
              <p className="text-sm text-foreground leading-relaxed pr-8">{note.text}</p>
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => handleDelete(note.id)}
                className={`absolute top-3 right-3 p-1 rounded-md transition-colors ${
                  deleting === note.id
                    ? 'bg-destructive text-destructive-foreground'
                    : 'text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100'
                }`}
                title={deleting === note.id ? 'Click again to confirm' : 'Delete note'}
              >
                <Trash2 size={13} />
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

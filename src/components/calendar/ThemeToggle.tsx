import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { getTheme, saveTheme } from '@/lib/localStorage';

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => getTheme() === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    saveTheme(dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      onClick={() => setDark(d => !d)}
      className="relative p-2.5 rounded-xl bg-secondary border border-border/50 text-foreground transition-colors"
      aria-label="Toggle theme"
    >
      <motion.div
        initial={false}
        animate={{ rotate: dark ? 180 : 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {dark ? <Moon size={18} /> : <Sun size={18} />}
      </motion.div>
    </motion.button>
  );
}

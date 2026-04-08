import { AnimatePresence, motion } from 'framer-motion';
import { monthImages, monthNames } from '@/lib/monthImages';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  month: number;
  year: number;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
}

export default function HeroImage({ month, year, onPrev, onNext, onToday }: Props) {
  return (
    <div className="relative w-full h-[40vh] lg:h-[50vh] overflow-hidden">
      <AnimatePresence mode="popLayout">
        <motion.img
          key={`${year}-${month}`}
          src={monthImages[month]}
          alt={monthNames[month]}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </AnimatePresence>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent" />

      {/* Month title */}
      <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10 flex items-end justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${year}-${month}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="text-3xl lg:text-5xl font-heading font-bold text-primary-foreground drop-shadow-lg">
              {monthNames[month]}
            </h1>
            <p className="text-primary-foreground/70 text-sm lg:text-base font-body mt-1">{year}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.08 }}
            onClick={onToday}
            className="px-3 py-1.5 rounded-lg bg-primary-foreground/20 backdrop-blur-md text-primary-foreground text-xs font-medium border border-primary-foreground/20 hover:bg-primary-foreground/30 transition-colors"
          >
            Today
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            onClick={onPrev}
            className="p-2 rounded-lg bg-primary-foreground/20 backdrop-blur-md text-primary-foreground border border-primary-foreground/20 hover:bg-primary-foreground/30 transition-colors"
          >
            <ChevronLeft size={18} />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            onClick={onNext}
            className="p-2 rounded-lg bg-primary-foreground/20 backdrop-blur-md text-primary-foreground border border-primary-foreground/20 hover:bg-primary-foreground/30 transition-colors"
          >
            <ChevronRight size={18} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}

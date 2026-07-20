import { motion } from 'framer-motion'

// Brief page-load intro (<1.5s). Fades out via AnimatePresence in App.
export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-base"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col items-center gap-4">
        <motion.svg
          width="52"
          height="52"
          viewBox="0 0 32 32"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <motion.circle cx="16" cy="16" r="4.5" fill="#3B82F6" />
          {[
            [7, 8],
            [25, 9],
            [8, 24],
            [24, 24],
          ].map(([x, y], i) => (
            <motion.g key={i}>
              <motion.line
                x1="16"
                y1="16"
                x2={x}
                y2={y}
                stroke="#3B82F6"
                strokeWidth="1.1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.6 }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
              />
              <motion.circle
                cx={x}
                cy={y}
                r="2.2"
                fill={i < 2 ? '#5B93FF' : '#22D3EE'}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 0.35 + i * 0.08 }}
              />
            </motion.g>
          ))}
        </motion.svg>
        <motion.span
          className="font-mono text-xs uppercase tracking-[0.3em] text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Loading
        </motion.span>
      </div>
    </motion.div>
  )
}

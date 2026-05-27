'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ToastProps {
  visible: boolean
  message: string
  onHide: () => void
}

export default function Toast({ visible, message, onHide }: ToastProps) {
  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(onHide, 3500)
    return () => clearTimeout(timer)
  }, [visible, onHide])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-6 right-6 z-50 bg-charcoal text-cream rounded-2xl shadow-2xl px-6 py-4 flex items-center gap-3 max-w-xs"
          initial={{ y: 70, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 70, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="w-2 h-2 rounded-full bg-terracotta shrink-0" />
          <span className="text-sm leading-snug">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

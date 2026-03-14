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
    const timer = setTimeout(onHide, 3000)
    return () => clearTimeout(timer)
  }, [visible, onHide])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-6 right-6 z-50 bg-white text-slate-800 rounded-2xl shadow-2xl px-6 py-4 font-medium"
          initial={{ x: '120%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '120%', opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

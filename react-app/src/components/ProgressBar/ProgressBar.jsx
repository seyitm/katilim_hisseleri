import { useRef, useEffect, useState } from 'react'

export default function ProgressBar({ targetWidth, danger = false }) {
  const ref = useRef(null)
  const [width, setWidth] = useState('0%')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWidth(targetWidth)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [targetWidth])

  return (
    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden relative" ref={ref}>
      <div
        className={`h-full rounded-full ${danger ? 'bg-red-500' : 'bg-emerald-500'}`}
        style={{ width, transition: 'width 800ms cubic-bezier(0.4,0,0.2,1)' }}
      />
    </div>
  )
}

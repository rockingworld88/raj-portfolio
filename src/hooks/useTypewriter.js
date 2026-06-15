import { useState, useEffect } from 'react'

export default function useTypewriter(texts, typeSpeed = 80, deleteSpeed = 40, pause = 1800) {
  const [display, setDisplay] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = texts[index]
    let timer

    if (!deleting) {
      if (display.length < current.length) {
        timer = setTimeout(() => setDisplay(current.slice(0, display.length + 1)), typeSpeed)
      } else {
        timer = setTimeout(() => setDeleting(true), pause)
      }
    } else {
      if (display.length > 0) {
        timer = setTimeout(() => setDisplay(display.slice(0, -1)), deleteSpeed)
      } else {
        setDeleting(false)
        setIndex((i) => (i + 1) % texts.length)
      }
    }

    return () => clearTimeout(timer)
  }, [display, deleting, index, texts, typeSpeed, deleteSpeed, pause])

  return display
}

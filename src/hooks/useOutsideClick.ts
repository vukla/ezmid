import { RefObject, useEffect, useRef } from "react"


export function useOutsideClick<T extends HTMLElement = HTMLElement> (ref: RefObject<T | null>, callback: () => void) {
  
  const callbackRef = useRef(callback)
  // eslint-disable-next-line react-hooks/refs
  callbackRef.current = callback

  useEffect(() => {
    if(!ref) return
    const handleOutsideClick = (event: MouseEvent | TouchEvent) => { 
      if (ref && !ref.current?.contains(event.target as Node)) callbackRef.current()
    }
    const handleEscapeClick = (event: KeyboardEvent) => { if(ref && event.key === 'Escape') callbackRef.current() }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscapeClick)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscapeClick)
    }
  }, [ref])

  return ref
}
import { useRef, useState } from 'react'
import LessonCard from '../components/LessonCard'

export default function Lesson05UseRef() {
  const inputRef = useRef(null)
  const renderCount = useRef(0)
  const [name, setName] = useState('')

  renderCount.current += 1

  function focusInput() {
    inputRef.current.focus()
  }

  return (
    <LessonCard title="Lesson 5: useRef">
      <p className="description">
        useRef can store a value that persists between renders without causing another render. It can also reference DOM elements.
      </p>

      <div className="example-box">
        <p>Render count stored in a ref: {renderCount.current}</p>
        <div className="input-row">
          <input
            ref={inputRef}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Type your name"
          />
          <button className="primary-button" onClick={focusInput}>Focus Input</button>
        </div>
      </div>
    </LessonCard>
  )
}

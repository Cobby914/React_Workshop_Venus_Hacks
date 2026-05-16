import { useState } from 'react'
import LessonCard from '../components/LessonCard'

export default function Lesson03UseState() {
  const [count, setCount] = useState(0)

  return (
    <LessonCard title="Lesson 3: useState">
      <p className="description">
        useState lets a component remember information and update the UI when that information changes.
      </p>

      <div className="example-box">
        <h3>Count: {count}</h3>
        <div className="action-row">
          <button className="primary-button" onClick={() => setCount(count + 1)}>Increase</button>
          <button className="secondary-button" onClick={() => setCount(count - 1)}>Decrease</button>
          <button className="secondary-button" onClick={() => setCount(0)}>Reset</button>
        </div>
      </div>

      <p className="code-note">
        State changes cause React to re-render the component with the new value.
      </p>
    </LessonCard>
  )
}

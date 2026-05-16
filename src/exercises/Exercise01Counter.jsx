import { useState } from 'react'
import LessonCard from '../components/LessonCard'

export default function Exercise01Counter() {
  const [count, setCount] = useState(0)

  return (
    <LessonCard title="Exercise 1: Counter">
      <p className="description">
        Practice useState by adding buttons that increase, decrease, and reset the counter.
      </p>

      <div className="example-box">
        <h3>Count: {count}</h3>
        <div className="action-row">
          <button className="primary-button" onClick={() => setCount(count + 1)}>+1</button>
          <button className="secondary-button" onClick={() => setCount(count - 1)}>-1</button>
          <button className="secondary-button" onClick={() => setCount(0)}>Reset</button>
        </div>
      </div>

      <p className="code-note">
        Challenge: Add a button that increases the count by 5.
      </p>
    </LessonCard>
  )
}

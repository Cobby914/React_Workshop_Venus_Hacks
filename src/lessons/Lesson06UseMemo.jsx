import { useMemo, useState } from 'react'
import LessonCard from '../components/LessonCard'

function slowDouble(number) {
  for (let i = 0; i < 30_000_000; i += 1) {
    // Simulate expensive work.
  }
  return number * 2
}

export default function Lesson06UseMemo() {
  const [number, setNumber] = useState(1)
  const [theme, setTheme] = useState('light')

  const doubled = useMemo(() => slowDouble(number), [number])

  return (
    <LessonCard title="Lesson 6: useMemo">
      <p className="description">
        useMemo stores the result of an expensive calculation and only recalculates when its dependencies change.
      </p>

      <div className="example-box">
        <p>Theme: {theme}</p>
        <p>Number: {number}</p>
        <p>Doubled: {doubled}</p>
        <div className="action-row">
          <button className="primary-button" onClick={() => setNumber(number + 1)}>Increase Number</button>
          <button className="secondary-button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>Toggle Theme</button>
        </div>
      </div>

      <p className="code-note">
        Toggling the theme should not rerun the slow calculation because number did not change.
      </p>
    </LessonCard>
  )
}

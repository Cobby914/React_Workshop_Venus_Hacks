import { useEffect, useState } from 'react'
import LessonCard from '../components/LessonCard'

export default function Lesson04UseEffect() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return

    const intervalId = setInterval(() => {
      setSeconds((currentSeconds) => currentSeconds + 1)
    }, 1000)

    return () => clearInterval(intervalId)
  }, [isRunning])

  return (
    <LessonCard title="Lesson 4: useEffect">
      <p className="description">
        useEffect runs code after rendering. It is commonly used for timers, subscriptions, and data fetching.
      </p>

      <div className="example-box">
        <h3>Timer: {seconds}s</h3>
        <div className="action-row">
          <button className="primary-button" onClick={() => setIsRunning(true)}>Start</button>
          <button className="secondary-button" onClick={() => setIsRunning(false)}>Pause</button>
          <button className="secondary-button" onClick={() => setSeconds(0)}>Reset</button>
        </div>
      </div>

      <p className="code-note">
        The cleanup function clears the interval so the timer does not keep running in the background.
      </p>
    </LessonCard>
  )
}

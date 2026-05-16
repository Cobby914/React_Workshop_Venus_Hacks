import { memo, useCallback, useState } from 'react'
import LessonCard from '../components/LessonCard'

const ButtonLogger = memo(function ButtonLogger({ onLog }) {
  console.log('ButtonLogger rendered')

  return (
    <button className="primary-button" onClick={onLog}>
      Log Count
    </button>
  )
})

export default function Lesson07UseCallback() {
  const [count, setCount] = useState(0)
  const [theme, setTheme] = useState('light')

  const handleLog = useCallback(() => {
    console.log(`Current count: ${count}`)
  }, [count])

  return (
    <LessonCard title="Lesson 7: useCallback">
      <p className="description">
        useCallback remembers a function between renders. This can help when passing functions to memoized child components.
      </p>

      <div className="example-box">
        <p>Count: {count}</p>
        <p>Theme: {theme}</p>
        <div className="action-row">
          <button className="secondary-button" onClick={() => setCount(count + 1)}>Increase Count</button>
          <button className="secondary-button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>Toggle Theme</button>
          <ButtonLogger onLog={handleLog} />
        </div>
      </div>

      <p className="code-note">
        Open the console to see when the child component renders.
      </p>
    </LessonCard>
  )
}

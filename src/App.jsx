import { useState } from 'react'
import Lesson01Components from './lessons/Lesson01Components'
import Lesson02Props from './lessons/Lesson02Props'
import Lesson03UseState from './lessons/Lesson03UseState'
import Lesson04UseEffect from './lessons/Lesson04UseEffect'
import Lesson05UseRef from './lessons/Lesson05UseRef'
import Lesson06UseMemo from './lessons/Lesson06UseMemo'
import Lesson07UseCallback from './lessons/Lesson07UseCallback'
import Lesson08CustomHooks from './lessons/Lesson08CustomHooks'
import Lesson09AsyncFetch from './lessons/Lesson09AsyncFetch'
import Exercise01Counter from './exercises/Exercise01Counter'
import Exercise02TodoList from './exercises/Exercise02TodoList'
import Exercise03AsyncUsers from './exercises/Exercise03AsyncUsers'

const lessons = [
  { title: '1. Components', component: <Lesson01Components /> },
  { title: '2. Props', component: <Lesson02Props /> },
  { title: '3. useState', component: <Lesson03UseState /> },
  { title: '4. useEffect', component: <Lesson04UseEffect /> },
  { title: '5. useRef', component: <Lesson05UseRef /> },
  { title: '6. useMemo', component: <Lesson06UseMemo /> },
  { title: '7. useCallback', component: <Lesson07UseCallback /> },
  { title: '8. Custom Hooks', component: <Lesson08CustomHooks /> },
  { title: '9. Async Fetch', component: <Lesson09AsyncFetch /> },
]

const exercises = [
  { title: 'Exercise: Counter', component: <Exercise01Counter /> },
  { title: 'Exercise: Todo List', component: <Exercise02TodoList /> },
  { title: 'Exercise: Async Users', component: <Exercise03AsyncUsers /> },
]

const sections = [...lessons, ...exercises]

export default function App() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const selectedSection = sections[selectedIndex]

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="logo">⚛</span>
          <div>
            <h1>React Hooks Async Lab</h1>
            <p>Learn React by editing small examples.</p>
          </div>
        </div>

        <nav className="lesson-nav" aria-label="Lessons and exercises">
          {sections.map((section, index) => (
            <button
              key={section.title}
              onClick={() => setSelectedIndex(index)}
              className={selectedIndex === index ? 'active' : ''}
            >
              {section.title}
            </button>
          ))}
        </nav>
      </aside>

      <section className="lesson-panel">
        {selectedSection.component}
      </section>
    </main>
  )
}

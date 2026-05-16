import LessonCard from '../components/LessonCard'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import { useCounter } from '../hooks/useCounter'
import { useFetch } from '../hooks/useFetch'

export default function Lesson08CustomHooks() {
  const { count, increment, decrement, reset } = useCounter(5)
  const { data, status, error } = useFetch('https://jsonplaceholder.typicode.com/posts?_limit=5')

  return (
    <LessonCard title="Lesson 8: Custom Hooks">
      <p className="description">
        Custom hooks let you reuse stateful logic across multiple components.
      </p>

      <div className="example-box">
        <h3>useCounter Example</h3>
        <p>Count: {count}</p>
        <div className="action-row">
          <button className="primary-button" onClick={increment}>Increase</button>
          <button className="secondary-button" onClick={decrement}>Decrease</button>
          <button className="secondary-button" onClick={reset}>Reset</button>
        </div>
      </div>

      <div className="example-box">
        <h3>useFetch Example</h3>
        {status === 'loading' && <LoadingSpinner message="Loading posts..." />}
        {status === 'error' && <ErrorMessage message={error} />}
        {status === 'success' && (
          <ul className="list">
            {data.map((post) => (
              <li key={post.id}>{post.title}</li>
            ))}
          </ul>
        )}
      </div>
    </LessonCard>
  )
}

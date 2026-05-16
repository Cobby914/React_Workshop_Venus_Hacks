import { useEffect, useState } from 'react'
import LessonCard from '../components/LessonCard'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'

export default function Lesson09AsyncFetch() {
  const [users, setUsers] = useState([])
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchUsers() {
      try {
        setStatus('loading')
        setError(null)

        const response = await fetch('https://jsonplaceholder.typicode.com/users', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Failed to fetch users')
        }

        const data = await response.json()
        setUsers(data)
        setStatus('success')
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
          setStatus('error')
        }
      }
    }

    fetchUsers()

    return () => controller.abort()
  }, [])

  return (
    <LessonCard title="Lesson 9: Async Fetching">
      <p className="description">
        Async fetching usually needs three UI states: loading, error, and success.
      </p>

      <div className="example-box">
        {status === 'loading' && <LoadingSpinner message="Loading users..." />}
        {status === 'error' && <ErrorMessage message={error} />}
        {status === 'success' && (
          <ul className="list">
            {users.map((user) => (
              <li key={user.id}>{user.name} — {user.email}</li>
            ))}
          </ul>
        )}
      </div>

      <p className="code-note">
        This example also uses AbortController to cancel the request if the component unmounts.
      </p>
    </LessonCard>
  )
}

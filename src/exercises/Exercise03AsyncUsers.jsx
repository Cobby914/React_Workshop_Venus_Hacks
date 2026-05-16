import { useState } from 'react'
import LessonCard from '../components/LessonCard'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'

export default function Exercise03AsyncUsers() {
  const [users, setUsers] = useState([])
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState(null)

  async function loadUsers() {
    try {
      setStatus('loading')
      setError(null)

      const response = await fetch('https://jsonplaceholder.typicode.com/users')

      if (!response.ok) {
        throw new Error('Unable to load users')
      }

      const data = await response.json()
      setUsers(data)
      setStatus('success')
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  return (
    <LessonCard title="Exercise 3: Async Users">
      <p className="description">
        Practice async fetching by loading users after a button click.
      </p>

      <button className="primary-button" onClick={loadUsers}>Load Users</button>

      <div className="example-box">
        {status === 'idle' && <p>Click the button to load users.</p>}
        {status === 'loading' && <LoadingSpinner message="Loading users..." />}
        {status === 'error' && <ErrorMessage message={error} />}
        {status === 'success' && (
          <ul className="list">
            {users.map((user) => (
              <li key={user.id}>{user.name} — {user.company.name}</li>
            ))}
          </ul>
        )}
      </div>

      <p className="code-note">
        Challenge: Add a search input that filters the loaded users by name.
      </p>
    </LessonCard>
  )
}

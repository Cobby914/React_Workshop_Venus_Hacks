import { useState } from 'react'
import LessonCard from '../components/LessonCard'

export default function Exercise02TodoList() {
  const [todos, setTodos] = useState(['Learn components', 'Practice useState'])
  const [newTodo, setNewTodo] = useState('')

  function addTodo(event) {
    event.preventDefault()

    const trimmedTodo = newTodo.trim()
    if (!trimmedTodo) return

    setTodos([...todos, trimmedTodo])
    setNewTodo('')
  }

  function removeTodo(todoToRemove) {
    setTodos(todos.filter((todo) => todo !== todoToRemove))
  }

  return (
    <LessonCard title="Exercise 2: Todo List">
      <p className="description">
        Practice arrays in state by adding and removing todo items.
      </p>

      <form className="input-row" onSubmit={addTodo}>
        <input
          value={newTodo}
          onChange={(event) => setNewTodo(event.target.value)}
          placeholder="Add a todo"
        />
        <button className="primary-button" type="submit">Add</button>
      </form>

      <ul className="list">
        {todos.map((todo) => (
          <li key={todo}>
            {todo}{' '}
            <button className="secondary-button" onClick={() => removeTodo(todo)}>Remove</button>
          </li>
        ))}
      </ul>

      <p className="code-note">
        Challenge: Add a completed/not completed toggle for each todo.
      </p>
    </LessonCard>
  )
}

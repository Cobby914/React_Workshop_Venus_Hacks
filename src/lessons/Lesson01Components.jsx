import LessonCard from '../components/LessonCard'

function WelcomeMessage() {
  return <p className="success">This text comes from a reusable component.</p>
}

export default function Lesson01Components() {
  return (
    <LessonCard title="Lesson 1: Components">
      <p className="description">
        Components are reusable pieces of UI. In React, a component is usually a function that returns JSX.
      </p>

      <div className="example-box">
        <WelcomeMessage />
        <WelcomeMessage />
      </div>

      <p className="code-note">
        Try editing the WelcomeMessage component and notice that both copies update.
      </p>
    </LessonCard>
  )
}

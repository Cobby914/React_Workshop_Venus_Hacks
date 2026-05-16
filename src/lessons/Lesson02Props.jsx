import LessonCard from '../components/LessonCard'

function ProfileCard({ name, role, favoriteTool }) {
  return (
    <div className="example-box">
      <h3>{name}</h3>
      <p>{role}</p>
      <p>Favorite tool: {favoriteTool}</p>
    </div>
  )
}

export default function Lesson02Props() {
  return (
    <LessonCard title="Lesson 2: Props">
      <p className="description">
        Props let a parent component pass information into a child component.
      </p>

      <ProfileCard name="Ada" role="Frontend Developer" favoriteTool="React" />
      <ProfileCard name="Lin" role="Backend Developer" favoriteTool="Node.js" />

      <p className="code-note">
        Try adding a new prop to ProfileCard, such as location or year.
      </p>
    </LessonCard>
  )
}

export default function Index({ tasks = [] }) {
  return (
    <div>
      <h1>Tasks</h1>
      <div>Hello</div>
      <ul>
        {tasks.map(t => <li key={t.id}>{t.title}</li>)}
      </ul>
    </div>
  )
}
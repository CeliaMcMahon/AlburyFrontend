import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState<string>('');

  useEffect(() => {
    fetch('/api/IdeaHandler')
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
  }, [])

  return (
    <>
      <div>
        <div>Nadia is the coolest ever!!!!!</div>
        <div>Mitch sucks at git</div>
        <div>Message: {message}</div>
      </div>
    </>
  )
}

export default App

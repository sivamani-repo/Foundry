import { useState } from 'react'
import './index.css'

function App() {
  const [count, setCount] = useState(5)
  const [msg, setMsg] = useState('')

  const add = () => {
  setCount(prev => prev + 1)
  setMsg('')
}

const remove = () => {
  if (count === 0) {
    setMsg("Counter can't be negative!")
    return
  }

  setCount(prev => prev - 1)
  setMsg('')
}

  return (
    <div className="container">
      <h1>Sequence Counter</h1>

      <h2>Counter Value: {count}</h2>

      <div className="buttons">
        <button id="b1" onClick={add}>
          + Add
        </button>

        <button id="b2" onClick={remove}>
          - Remove
        </button>
      </div>

      <p id="p1" className="message">{msg}</p>
    </div>
  )
}

export default App
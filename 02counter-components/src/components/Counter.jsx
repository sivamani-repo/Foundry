import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h1>Simple Counter</h1>
      <div className="count">{count}</div>
      <div className="buttons">
        <button onClick={() => setCount(count - 1)}>-</button>
        <button className="reset" onClick={() => setCount(0)}>
          Reset
        </button>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>
    </div>
  );
}

export default Counter;
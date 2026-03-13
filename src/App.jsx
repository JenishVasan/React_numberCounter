import { useState } from 'react';
import './App.css';

function App() {

  const [count, setCount] = useState(0);

  function addCount() {
    setCount(count + 1);
  }

  return (
    <div className="container">
      <h1>React Counter</h1>
      <p className="count-display">Count: {count}</p>
      <div className="button-group">
        <button onClick={addCount}>
          Count
        </button>
        <button onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;

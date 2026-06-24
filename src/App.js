import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  // 1. Without dependencies: Runs on every single render
  useEffect(() => {
    console.log("I run on EVERY render (Clicking ANY button triggers me)");
  });

  // 2. Empty Dependency Array []: Runs only ONCE (on component mount)
  useEffect(() => {
    console.log("I run only once when the COMPONENT FIRST LOADS");
  }, []);

  // 3. With Dependencies [count]: Runs only when 'count' specifically changes
  useEffect(() => {
    console.log(`I run ONLY when 'count' changes. Current: ${count}`);
    document.title = `Clicked ${count} times`;
  }, [count]);

  return (
    <div className="App">
      <header className="App-header">
        <h1>useEffect Demo</h1>
        <div className="card">
          <h2>Count is: {count}</h2>
          <button onClick={() => setCount(c => c + 1)}>
            Increment Count (triggers 1 & 3)
          </button>
        </div>
        
        <div className="card">
          <h2>Other Value is: {other}</h2>
          <button onClick={() => setOther(c => c + 1)}>
            Increment Other (triggers 1 only)
          </button>
        </div>
        
        <p>Check the console (F12) to see when each effect triggers!</p>
      </header>
    </div>
  );
}

export default App;

import { useState } from "react";
function App() {
  const [counter, setCounter] = useState(1);
  const handleClick = () => {
    setCounter((prevcount) => prevcount + 1);
    setCounter((prevcount) => prevcount + 1);
    setCounter((prevcount) => prevcount + 1);
  };
  return (
    <div className="App" style={{ padding: 20 }}>
      <h1>{counter}</h1>
      <button onClick={handleClick}>update</button>
    </div>
  );
}

export default App;

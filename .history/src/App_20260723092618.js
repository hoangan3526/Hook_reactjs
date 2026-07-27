import { useState } from "react";
function App() {
  const order = [100, 200, 300];
  const [counter, setCounter] = useState(() => {
    const result = order.reduce((total, cur) => total + cur);
    return result;
  });
  const handleClick = () => {
    setCounter(counter + 1);
  };
  return (
    <div className="App" style={{ padding: 20 }}>
      <h1>{counter}</h1>
      <button onClick={handleClick}>update</button>
    </div>
  );
}

export default App;

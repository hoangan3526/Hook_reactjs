import { useState } from "react";
function App() {
  const order = [100, 200, 300];
  const [counter, setCounter] = useState({
    name: "Nguyen van a ",
    contact: "255 to 11 ap dong cu lao gieng cho moi an giang ",
  });
  const handleClick = () => {
    setCounter({ ...counter, love: "doc than dui tinh" });
  };
  return (
    <div className="App" style={{ padding: 20 }}>
      <h1>{JSON.stringify(counter)}</h1>
      <button onClick={handleClick}>update</button>
    </div>
  );
}

export default App;

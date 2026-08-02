import Content from "./Content";
import { useState } from "react";

function App() {
  const [click, setClick] = useState("");
  return (
    <div className="App" style={{ padding: 20 }}>
      <button onClick={() => setClick(!click)}>Show</button>
      {click && <Content />}
    </div>
  );
}

export default App;

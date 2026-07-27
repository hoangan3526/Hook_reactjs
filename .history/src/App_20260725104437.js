import { useState } from "react";
import { use } from "react";
import Content from "./Content";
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

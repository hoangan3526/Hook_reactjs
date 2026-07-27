import { use, useState } from "react";
function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const handelClick = () => {
    console.log({
      name,
      email,
    });
  };
  return (
    <div className="App" style={{ padding: 20 }}>
      <input value={name} onChange={(e) => e.target.value} />
      <input value={email} onChange={(e) => e.target.value} />
      <button onClick={handelClick}>register</button>
    </div>
  );
}

export default App;

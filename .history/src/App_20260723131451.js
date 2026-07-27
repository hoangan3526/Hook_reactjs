import { use, useState } from "react";
function App() {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  return (
    <div className="App" style={{ padding: 20 }}>
      <input value={name} />
      <input value={email} />
      <button>register</button>
    </div>
  );
}

export default App;

import { useState } from "react";
function App() {
  const Listgift = ["Iphone 11 pro max", " 1 cai quat", " 1 chiec VF5"];
  const [gift, setGift] = useState();
  const handleClick = () => {
    setCounter((prevcount) => prevcount + 1);
    const index = Math.floor(Math.random() * Listgift.length());
    console.log(index);
  };
  return (
    <div className="App" style={{ padding: 20 }}>
      <h1>{gift || "hien tai chua co phan thuong"}</h1>
      <button onClick={handleClick}>update</button>
    </div>
  );
}

export default App;

import Content from "./Content";
import { useState } from "react";
import "./App.css";
function App() {
  const [theme, setTheme] = useState("dark");
  const toggleTheme = () => {
    setTheme(theme === "darl" ? "light" : "dark");
  };
  return (
    <div className="App" style={{ padding: 20 }}>
      <button onClick={toggleTheme}>Toggle theme</button>
      {<Content theme={theme} />}
    </div>
  );
}

export default App;

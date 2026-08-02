// import Content from "./Content";
import { createContext, useState } from "react";
import "./App.css";
function App() {
  export const themeContext = createContext();
  const [theme, setTheme] = useState("dark");
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };
  return (
    <themeContext.Provider value={theme}>
      <div className="App" style={{ padding: 20 }}>
        <button onClick={toggleTheme}>Toggle theme</button>
        {<Content theme={theme} />}
      </div>
    </themeContext.Provider>
  );
}

export default App;

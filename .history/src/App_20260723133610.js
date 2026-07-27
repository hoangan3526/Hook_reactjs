import { useState } from "react";
const course = [
  { id: 1, name: "HTML CSS" },
  { id: 2, name: "Jasvacript" },
  {
    id: 3,
    name: "React JS",
  },
];
function App() {
  const handelClick = () => {};
  const [check, setCheck] = useState();
  return (
    <div className="App" style={{ padding: 20 }}>
      {course.map((course) => {
        <div key={course.id}>
          <input type="radio" /> {course.name}
        </div>;
      })}
      <button onClick={handelClick}>register</button>
    </div>
  );
}

export default App;

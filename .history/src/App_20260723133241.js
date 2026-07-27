import { use, useState } from "react";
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
  return (
    <div className="App" style={{ padding: 20 }}>
      {course.map((course) => {
        <div key={course.id}>
          <input type={"radio"} />
          <label>{course.name}</label>
        </div>;
      })}
    </div>
  );
}

export default App;

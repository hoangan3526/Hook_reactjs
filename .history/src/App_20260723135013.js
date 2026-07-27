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
  const [checked, setChecked] = useState();
  console.log(checked);

  const handelClick = () => {
    console.log(checked);
  };

  return (
    <div className="App" style={{ padding: 20 }}>
      {course.map((course) => (
        <div key={course.id}>
          <input
            type="radio"
            checked={checked === course.id}
            onChange={() => setChecked(course.id)}
          />{" "}
          {course.name}
        </div>
      ))}
      <button onClick={handelClick}>register</button>
    </div>
  );
}

export default App;

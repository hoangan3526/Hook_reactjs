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
  const [job, setJob] = useState();
  const [jobs, setJobs] = useState();
  const handelSubmit = () => {};
  return (
    <div className="App" style={{ textAlign: "center", padding: 20 }}>
      <input value={job} onChange={(e) => setJob(e.target.value)} />

      <button onSubmit={handelSubmit}>register</button>
      <ul>
        {jobs.map((job, index) => (
          <li key={index}>{job}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;

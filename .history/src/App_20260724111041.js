import { useState } from "react";

function App() {
  const [job, setJob] = useState();
  const [jobs, setJobs] = useState([]);
  const handelSubmit = (id) => {
    setJobs((prev) => [...prev, job]);
  };
  console.log(jobs);

  return (
    <div className="App" style={{ textAlign: "center", padding: 20 }}>
      <input value={job} onChange={(e) => setJobs(e.target.value)} />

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

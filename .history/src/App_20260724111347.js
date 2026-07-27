import { useState } from "react";

function App() {
  const [job, setJob] = useState("");
  const [jobs, setJobs] = useState([]);
  const handelSubmit = () => {
    setJobs((prev) => [...prev, job]);
    console.log(jobs);
  };

  return (
    <div className="App" style={{ textAlign: "center", padding: 20 }}>
      <input value={job} onChange={(e) => setJob(e.target.value)} />

      <button onClick={handelSubmit}>register</button>
      <ul>
        {jobs.map((job, index) => (
          <li key={index}>{job}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;

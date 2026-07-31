import { useReducer } from "react";
const initState = {
  job: "",
  jobs: [],
};
const SET_JOB = "SET_JOB";
const ADD_JOB = "ADD_JOB";
const DELETE_JOB = "DELETE_JOB";

const setJob = (payload) => {
  return {
    type: SET_JOB,
    payload,
  };
};
const addJob = (payload) => {
  return {
    type: ADD_JOB,
    payload,
  };
};
const deleteJob = (payload) => {
  return {
    type: DELETE_JOB,
    payload,
  };
};
const reducer = (state, action) => {
  switch (action.type) {
    case SET_JOB:
      return { ...state, job: action.payload };

    case ADD_JOB:
      return {
        ...state,
        jobs: [...state.jobs, action.payload],
      };
    case DELETE_JOB:
      return {
        ...state,
        jobs: [...state.jobs].slice(action.payload, 1),
      };
    default:
      return new console.error("defau invalit");
  }
};
function Content() {
  const [state, dispatch] = useReducer(reducer, initState);
  const { job, jobs } = state;
  console.log(state);
  const handelClick = () => {
    dispatch(addJob(job));
    dispatch(setJob(""));
  };
  const handelDelete = (index) => {
    return dispatch(deleteJob(index));
  };
  return (
    <div className="content" style={{ padding: 20 }}>
      <input
        value={job}
        onChange={(e) => {
          dispatch(setJob(e.target.value));
        }}
        placeholder="Nhap cong viec"
      />
      <button onClick={handelClick}>add</button>
      <ul>
        {jobs.map((job, index) => (
          <>
            <li key={index}>{job}</li>
            <span onClick={() => handelDelete(index)}>&times;</span>
          </>
        ))}
      </ul>
    </div>
  );
}

export default Content;

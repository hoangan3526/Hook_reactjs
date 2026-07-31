import { useMemo, useReducer, useState } from "react";
const initState = {
    job : "" ,
    jobs : []
  }
 const ADD_JOB = "ADD_JOB";
 const SET_JOB ="SET_JOB" ;
 const DELETE_JOB ="DELETE_JOB";

 const reducer = (initState , action) => {
    console.log(initState);
    
 }
function Content() {
  const [state , dispatch] = useReducer(reducer , initState);
  return (
    
    <div className="content" style={{ padding: 20 }}>
      <input value={state} placeholder="Nhap cong viec"/>
      <button onClick={}>add</button>
    <ul>

    </ul>
    </div>
  );
}

export default Content;

import { useState, useEffect, useRef } from "react";

function Content() {
  const [count, setCount] = useState(60);
  const timeId = useRef();
  const prev = useRef();
  useEffect(() => {
    prev.current = count;
  }, [count]);
  const handelStart = () => {
    timeId.current = setInterval(() => {
      setCount((prev) => prev - 1);
    }, 1000);
  };
  const handelStop = () => {
    clearInterval(timeId.current);
    console.log(count, prev.current);
  };

  return (
    <div className="content">
      <h1>{count}</h1>
      <button onClick={handelStart}>Start</button>
      <button onClick={handelStop}>Stop</button>
    </div>
  );
}
export default Content;

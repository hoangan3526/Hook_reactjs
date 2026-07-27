import { useEffect, useState } from "react";
function Content() {
  const [title, setTitle] = useState("");
  const [name, setName] = useState("");
  useEffect(() => {
    document.title = setTitle(title);
  });
  return (
    <div className="content">
      <input value={name} onChange={(e) => setName(e.target.value)} />
    </div>
  );
}
export default Content;

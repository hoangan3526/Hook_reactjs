import { useEffect, useState } from "react";
function Content() {
  const [title, setTitle] = useState("");
  const [name, setName] = useEffect([]);

  useEffect(() => {
    document.title = title;
  });
  console.log(" re-render title");

  return (
    <div className="content">
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
    </div>
  );
}
export default Content;

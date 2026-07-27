import { useEffect, useState } from "react";
function Content() {
  const [title, setTitle] = useState("");

  useEffect(() => {
    document.title = title;
    console.log(title);
  });
  console.log(title);

  return (
    <div className="content">
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
    </div>
  );
}
export default Content;

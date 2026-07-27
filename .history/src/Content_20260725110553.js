import { useEffect, useState } from "react";
function Content() {
  const [title, setTitle] = useState("");
  const [name, setName] = useEffect([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json)
      .then((post) => console.log(post.title));
  });
  console.log(" re-render title");

  return (
    <div className="content">
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
    </div>
  );
}
export default Content;

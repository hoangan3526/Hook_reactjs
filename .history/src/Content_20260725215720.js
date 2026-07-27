import { useEffect, useState } from "react";
const tabs = ["posts", "comments", "albums"];
function Content() {
  const [title, setTitle] = useState("");
  const [posts, setPosts] = useState([]);
  const [type, setType] = useState("posts");

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/${type}`)
      .then((res) => res.json())
      .then((posts) => {
        setPosts(posts);
      });
  }, [type]);
  useEffect(() => {
    const handelEvent = () => {
      console.log(window.scrollY);
    };
    window.addEventListener("scroll", handelEvent);
  }, []);

  return (
    <div className="content">
      {tabs.map((tab) => (
        <button
          key={tab}
          style={tab === type ? { color: "#fff", backgroundColor: "#ccc" } : {}}
          onClick={() => setType(tab)}
        >
          {tab}
        </button>
      ))}
      <input value={title} onChange={(e) => setTitle(e.target.value)} />

      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}
export default Content;

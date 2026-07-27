// import { type } from "@testing-library/user-event/dist/type";
import { useEffect, useState } from "react";
function Content() {
  const [title, setTitle] = useState("");
  const [posts, setPosts] = useEffect([]);
  // const [type , setType] =useEffect()

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((posts) => {
        setPosts(posts);
      });
  }, []);

  return (
    <div className="content">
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

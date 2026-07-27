import { useEffect, useState } from "react";
const tabs = ["posts", "comments", "albums"];
function Content() {
  const [title, setTitle] = useState("");
  const [posts, setPosts] = useState([]);
  const [type, setType] = useState("posts");
  const [showButton, setShowButton] = useState(false);
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/${type}`)
      .then((res) => res.json())
      .then((posts) => {
        setPosts(posts);
      });
  }, [type]);
  useEffect(() => {
    const handelEvent = () => {
      if (window.scrollY >= 200) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };
    window.addEventListener("scroll", handelEvent);
    return () => {
      window.removeEventListener("scroll", handelEvent);
    };
  }, []);
  useEffect(() => {
    const handelResize = () => {
      setWidth(window.innerWidth);
      console.log(width);
    };

    window.addEventListener("resize", handelResize);
    return () => {
      window.removeEventListener("resize", handelResize);
    };
  });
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
      {showButton && (
        <button style={{ position: "fixed", right: 20, bottom: 20 }}>
          go to top
        </button>
      )}
    </div>
  );
}
export default Content;

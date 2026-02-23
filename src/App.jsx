import { useState, useEffect } from "react";
import About from "./pages/About";
import { Button } from "./components/ui/Button";

function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState("dark");
  const [page, setPage] = useState("home");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=10")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          <h1 style={{ margin: 0 }}>React Playground</h1>
          <nav style={{ display: "flex", gap: "1rem" }}>
            <Button onClick={() => setPage("home")}>Home</Button>
            <Button onClick={() => setPage("about")}>About</Button>
          </nav>
        </div>
        <Button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? "Light" : "Dark"} mode
        </Button>
      </div>

      <hr />

      {page === "about" ? (
        <About />
      ) : (
        <>
          <h2>Counter</h2>
          <p>Count: {count}</p>
          <Button onClick={() => setCount(count + 1)}>Increase</Button>
          <Button onClick={() => setCount(count - 1)}>Decrease</Button>

          <hr />

          <h2>Input</h2>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type something..."
          />
          <p>You typed: {text}</p>

          <hr />

          <h2>Blog Posts</h2>
          {loading ? (
            <p>Loading...</p>
          ) : (
            posts.map((post) => (
              <div key={post.id} style={{ marginBottom: "1.5rem" }}>
                <h3>{post.title}</h3>
                <p>{post.body}</p>
              </div>
            ))
          )}
        </>
      )}
    </div>
  );
}

export default App;

import { useState, useEffect } from "react";
import About from "./pages/About";
import { Button } from "./components/ui/Button";
import { Avatar } from "./components/ui/Avatar";

const AUTHORS = [
  "Alice Morgan", "Ben Carter", "Clara Davis", "Diego Reyes",
  "Eva Nakamura", "Frank Liu", "Grace Okonkwo", "Henry Park",
  "Isla Torres", "James Webb",
];

function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState("dark");
  const [page, setPage] = useState("home");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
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
    <div className="min-h-screen bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-6">
            <h1 className="text-3xl font-bold m-0">React Playground</h1>
            <nav className="flex gap-3">
              <Button onClick={() => setPage("home")}>Home</Button>
              <Button onClick={() => setPage("about")}>About</Button>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <Avatar name="Asher Beck" />
            <Button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? "Light" : "Dark"} mode
            </Button>
          </div>
        </div>

        <hr className="my-6 border-zinc-200 dark:border-zinc-700" />

        {page === "about" ? (
          <About />
        ) : (
          <>
            <h2 className="text-2xl font-semibold mb-3">Counter</h2>
            <p className="mb-3">Count: {count}</p>
            <div className="flex gap-2">
              <Button onClick={() => setCount(count + 1)}>Increase</Button>
              <Button onClick={() => setCount(count - 1)}>Decrease</Button>
            </div>

            <hr className="my-6 border-zinc-200 dark:border-zinc-700" />

            <h2 className="text-2xl font-semibold mb-3">Input</h2>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type something..."
              className="border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded px-3 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="mt-2">You typed: {text}</p>

            <hr className="my-6 border-zinc-200 dark:border-zinc-700" />

            <h2 className="text-2xl font-semibold mb-3">Blog Posts</h2>
            {loading ? (
              <p>Loading...</p>
            ) : (
              posts.map((post) => (
                <div key={post.id} className="mb-6">
                  <div className="flex items-center gap-2 mb-1">
                    <Avatar name={AUTHORS[(post.id - 1) % AUTHORS.length]} size="sm" />
                    <span className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                      {AUTHORS[(post.id - 1) % AUTHORS.length]}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold capitalize">{post.title}</h3>
                  <p className="text-zinc-500 dark:text-zinc-400">{post.body}</p>
                </div>
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;

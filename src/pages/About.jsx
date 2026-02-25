import { Avatar } from "../components/ui/Avatar";

function About() {
  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Avatar name="Asher Beck" size="lg" />
        <div>
          <h2 className="text-2xl font-semibold">Asher Beck</h2>
          <p className="text-zinc-500 dark:text-zinc-400">React Playground author</p>
        </div>
      </div>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    </div>
  );
}

export default About;

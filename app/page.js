import Nav from "../components/Nav";
import Cover from "../components/Cover";
import ScrollCue from "../components/ScrollCue";
import About from "../components/About";
import Education from "../components/Education";
import Involvement from "../components/Involvement";

export default function Home() {
  return (
    <main>
      <Nav />
      <Cover />
      <ScrollCue />
      <About />
      <Education />
      <Involvement />
    </main>
  );
}
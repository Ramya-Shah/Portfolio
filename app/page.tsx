import About from "./components/about/About";
import { pageMetadata } from "./site";

export const metadata = pageMetadata("/");

export default function Home() {
  return (
    <main>
      <About />
    </main>
  );
}

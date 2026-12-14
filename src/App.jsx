import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function App() {
  const container = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".title", { opacity: 0, y: 20, duration: 0.8 });
      });
    },
    { scope: container }
  );

  return (
    <main ref={container} className="flex min-h-screen items-center justify-center">
      <h1 className="title text-4xl font-bold">Ajay</h1>
    </main>
  );
}
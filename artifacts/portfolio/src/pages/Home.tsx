import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { introdata } from "../content_option";

const ANIMATED_STRINGS = [
  introdata.animated.first,
  introdata.animated.second,
  introdata.animated.third,
];

function useTypewriter(strings: string[], speed = 80, deleteSpeed = 40, delay = 1500) {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopIdx, setLoopIdx] = useState(0);

  useEffect(() => {
    const current = strings[loopIdx % strings.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setLoopIdx((prev) => prev + 1);
    } else {
      const nextText = isDeleting
        ? current.slice(0, text.length - 1)
        : current.slice(0, text.length + 1);
      timeout = setTimeout(() => setText(nextText), isDeleting ? deleteSpeed : speed);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, loopIdx, strings, speed, deleteSpeed, delay]);

  return text;
}

export default function Home() {
  const typed = useTypewriter(ANIMATED_STRINGS);

  return (
    <section id="home" className="home" style={{ paddingTop: "60px" }}>
      <div className="intro_sec">
        <div
          className="h_bg-image"
          style={{ backgroundImage: `url(${introdata.your_img_url})`, order: 2 }}
        ></div>
        <div className="text" style={{ order: 1 }}>
          <div className="align-self-center">
            <div className="intro">
              <h2 className="mb-1x">{introdata.title}</h2>
              <h1 className="mb-1x" style={{ fontSize: "clamp(1.5rem, 4vw, 3rem)", fontWeight: 700 }}>
                <span>{typed}</span>
                <span style={{ borderRight: "2px solid", animation: "blink 0.7s infinite" }}>|</span>
              </h1>
              <p className="mb-1x">{introdata.description}</p>
              <div className="intro_btn-action">
                <Link href="/portfolio">
                  <button id="button_p" className="ac_btn">
                    My Portfolio
                    <div className="ring one"></div>
                    <div className="ring two"></div>
                    <div className="ring three"></div>
                  </button>
                </Link>
                <Link href="/contact">
                  <button id="button_h" className="ac_btn">
                    Hire me
                    <div className="ring one"></div>
                    <div className="ring two"></div>
                    <div className="ring three"></div>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}

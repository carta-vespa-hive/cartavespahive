import { useState } from "react";
import { Work, GridIcon } from "./components/Work";
import { Study } from "./components/Study";
import { Foundry } from "./components/Foundry";
import { practices } from "./projects";

const email = "pheroh@cartavespahive.com";
const mailto = "mailto:" + email + "?subject=Project%20inquiry%20for%20Carta%20Vespa%20Hive";

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Carta Vespa Hive home">
      <img src="/mark.svg" alt="" width="45" height="42" />
      <span>Carta Vespa Hive</span>
    </a>
  );
}

function Header() {
  const [open, menu] = useState(false);
  return (
    <header
      className="site-header wrap"
      onKeyDown={(event) => {
        if (event.key === "Escape") menu(false);
      }}
    >
      <Brand />
      <button className="menu" aria-controls="navigation" aria-expanded={open} onClick={() => menu(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav
        aria-label="Primary navigation"
        id="navigation"
        className={open ? "expanded" : ""}
        onClick={() => menu(false)}
      >
        <a href="#work">Work</a>
        <a href="#practices">Services</a>
        <a href="#tool">Diagram Foundry</a>
        <a href="#about">About</a>
      </nav>
      <a href="#contact" className="inquire pill" onClick={() => menu(false)}>
        Start a project
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          aria-hidden="true"
        >
          <rect x="1.5" y="3.8" width="17" height="12.4" rx="2" />
          <path d="m2.3 5 7.7 5.5L17.7 5" />
        </svg>
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="headline">
      <div className="hero-copy">
        <p className="tag mono">Independent design studio</p>
        <h1 id="headline" aria-label="Cross-pollination">
          Cross<span className="pollen">
            -
            <svg aria-hidden="true" viewBox="0 0 126 46">
              <circle cx="10" cy="25" r="5" />
              <circle cx="27" cy="17" r="3" />
              <circle cx="37" cy="31" r="4" />
              <circle cx="54" cy="23" r="2.3" />
              <circle cx="61" cy="38" r="1.7" />
              <circle cx="73" cy="13" r="3.4" />
              <circle cx="92" cy="18" r="1.5" />
              <circle cx="108" cy="5" r="2.2" />
            </svg>
          </span>
          <wbr />pollination
        </h1>
        <p className="lead">
          A paper nest becomes a coat. A wasp becomes an interactive diagram. I’m Connor Impey,
          the designer and developer behind Carta Vespa Hive.
        </p>
        <div className="hero-actions">
          <a className="pill bright" href="#work">
            <GridIcon />
            Explore work
          </a>
          <a className="text-link" href="#tool">
            Try the Diagram Foundry
          </a>
        </div>
      </div>
      <Study />
    </section>
  );
}

function Practices() {
  return (
    <section className="wrap practices" id="practices" aria-labelledby="services-title">
      <div>
        <p className="tag mono">Studio services</p>
        <h2 id="services-title">What I make</h2>
      </div>
      <div className="services">
        {practices.map(({ title, copy, example }) => (
          <details key={title} name="practice">
            <summary>
              {title}
              <span className="plus" aria-hidden="true" />
            </summary>
            <p>{copy}</p>
            <a href={"#" + example} className="text-link">
              See related work
            </a>
          </details>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [copied, status] = useState("");
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      status("Address copied");
    } catch {
      status("Select the address to copy it");
    }
    window.setTimeout(() => status(""), 3500);
  }
  return (
    <>
      <section className="wrap about" id="about" aria-labelledby="about-title">
        <div>
          <p className="tag mono">About the studio</p>
          <h2 id="about-title">
            One studio.
            <br />
            <em>One set of hands.</em>
          </h2>
        </div>
        <div className="story">
          <p>
            Carta Vespa Hive is my independent design practice. When you hire the studio, you work directly
            with me, Connor Impey.
          </p>
          <p>
            I like starting with the part that’s hard to explain. How does a process fit on one page? What
            makes a drawing feel alive when you touch it? I use research, drawing, code and generative tools
            to try out answers.
          </p>
          <p>
            We’ll agree on the structure first. Then I’ll build the visual language around it and check the
            result with you, in the format you’ll actually use.
          </p>
        </div>
      </section>
      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="wrap">
          <p className="mono tag">Start a project</p>
          <h2 id="contact-title">
            What’s on <em>your mind?</em>
          </h2>
          <p>Send me what you have, who it’s for and when you need it. A rough sketch is plenty.</p>
          <div className="address">
            <a href={mailto}>{email}</a>
            <button aria-label="Copy email address" onClick={copyAddress}>
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                stroke="currentColor"
                strokeWidth="1.7"
                fill="none"
                aria-hidden="true"
              >
                <rect x="8" y="8" width="13" height="13" rx="2" />
                <path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2" />
              </svg>
            </button>
            <span role="status">{copied}</span>
          </div>
        </div>
      </section>
      <footer className="wrap">
        <Brand />
        <p>© {new Date().getFullYear()} Carta Vespa Hive LLC</p>
        <a className="text-link" href="#top">
          Back to top
        </a>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <div id="top">
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Practices />
        <Foundry />
        <Contact />
      </main>
    </div>
  );
}

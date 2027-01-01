const links = [
  { label: "X", href: "https://x.com/timileyinagba" },
  { label: "Email", href: "mailto:timi.agbaje.mail@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/timileyin-agbaje" },
  { label: "GitHub", href: "https://github.com/Timileyin-Agbaje" },
];

const linkClass =
  "underline decoration-neutral-400 underline-offset-4 hover:decoration-current";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col px-6 py-16 leading-relaxed sm:py-24">
      <header className="border-b border-neutral-200 pb-6">
        <h1 className="text-3xl font-semibold tracking-tight">
          Timileyin Agbaje
        </h1>
      </header>

      <section className="mt-8 space-y-4">
        <p>Hey there!</p>
        <p>
          I am Timileyin. I am a CS undergrad currently working on software and
          agent engineering problems.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">About</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5">
          <li>
            I am broadly interested in product, applied AI and cloud
            infrastructure, essentially manipulating AI to solve product
            problems.
          </li>
          <li>I enjoy playing chess and watching football #CFC</li>
          <li>
            I am open to internships and research opportunities, reach out at{" "}
            <a className={linkClass} href="mailto:timi.agbaje.mail@gmail.com">
              timi.agbaje.mail@gmail.com
            </a>
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Contact</h2>
        <p className="mt-4">
          I am always open to talk and can be reached on any of these channels:
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a className={linkClass} href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Projects and Research</h2>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Writing and Thoughts</h2>
      </section>

      <footer className="mt-auto pt-24 text-sm text-neutral-500">
        <div aria-hidden="true" className="footer-line h-px" />
        <div className="mt-4 flex flex-wrap justify-between gap-2">
          <p>© Timileyin Agbaje 2027</p>
          <p>
            Last updated: <time dateTime="2027-01-01">Jan 1, 2027</time>
          </p>
        </div>
      </footer>
    </main>
  );
}

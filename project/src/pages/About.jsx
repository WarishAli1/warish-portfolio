export default function About() {
  return (
    <main className="about">
      <div className="about-inner">
        <header className="about-header">
          <h1>
            About<span>.</span>
          </h1>
          <p>A little context about my background, interests, and direction.</p>
        </header>

        <div className="about-body">
          <aside className="about-photo">
            <img
              src="/warish_ali.jpg"
              width="1240"
              height="940"
              alt="Warish Ali working on a laptop, looking at the camera"
            />
            <div className="about-links">
              <a className="about-button" href="/warish_ali_resume.pdf" download>
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
                </svg>
                <span className="about-button-label">Download resume</span>
              </a>
              <a
                className="about-email"
                href="mailto:warishali.contact@gmail.com"
              >
                Email me
              </a>
            </div>
          </aside>

          <article className="about-story" lang="en">
            <p>
              I am an undergraduate Computer Engineering student at Advance
              College of Engineering and Management (ACEM), Kathmandu.
            </p>
            <p>
              I work as a Full-Stack Java Developer with experience in Java,
              Vue.js, backend systems, APIs, and databases. Through practical
              projects, I have gained experience building software that is
              functional, scalable, and user-focused.
            </p>
            <p>
              Currently, I am exploring Machine Learning and expanding my
              understanding of how intelligent systems learn from data. I enjoy
              learning new concepts, experimenting with different technologies,
              and applying them through hands-on projects.
            </p>
            <p>
              I am naturally curious about how systems work, from the underlying
              logic to the complete solutions people interact with every day.
              For me, technology is a continuous learning journey, and I am
              always looking for opportunities to grow, build, and improve.
            </p>
            <p>
              Outside of tech, I enjoy writing poems and songs, and I also enjoy
              singing.
            </p>
          </article>
        </div>
      </div>
    </main>
  );
}
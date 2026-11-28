export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Contact</h2>
        <p className="contact-text">
          I'm looking for my first front-end role. Feel free to reach out.
        </p>
        <div className="contact-links">
          <a href="mailto:sofesy702@gmail.com" className="btn btn-primary">
            Email Me
          </a>
          {/* <a
            href="https://www.linkedin.com/in/safa-kourdi-2a2b43440"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            LinkedIn
          </a> */}
          <a
            href="https://github.com/Safa-Kourdi"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

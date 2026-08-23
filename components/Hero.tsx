export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        <div className="hero-left">
          <p className="eyebrow">VIRTUAL LABORATORY</p>
          <h1>Practical Learning Beyond the Classroom</h1>
          <p className="lead">Practise GCE practicals and experiments in an interactive virtual laboratory designed to help students learn, experiment and prepare for practical examinations.</p>
          <div className="cta-row">
            <a className="btn primary" href="#get-started">Start Learning</a>
            <a className="btn" href="#experiments">Explore Experiments</a>
          </div>
          <p className="support">Designed for secondary schools in Cameroon — aligned to GCE O-Level and A-Level practical syllabuses.</p>
        </div>
        <div className="hero-right" aria-hidden>
          <div className="mock-lab">
            <svg width="420" height="260" viewBox="0 0 420 260" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="8" y="8" width="404" height="244" rx="12" fill="#F7FBFF" stroke="#E6F0FF" />
              <circle cx="120" cy="120" r="36" fill="#B4FFE5" />
              <rect x="220" y="80" width="140" height="20" rx="6" fill="#0B5FFF" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useFadeObserver from '../hooks/useFadeObserver';
import EcoLogo from '../components/EcoLogo';

export default function Home({ openLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  useFadeObserver();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (location.state?.requireLogin) {
      openLogin();
      navigate(location.pathname, { replace: true });
    }
  }, [location, openLogin, navigate]);

  const scrollToHow = () => {
    document.getElementById('how')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="hero-l">
          <div className="hero-badge">
            <div className="badge-dot" />
            <span>Student Sustainability Prototype · Indore, Madhya Pradesh</span>
          </div>
          <h1 className="sh sh-xl">Give Electronics a Second Life.</h1>
          <div className="hero-tagline-sub">Small Actions. Cleaner Tomorrow.</div>
          <p className="sub">
            Old electronics should not end up in landfills. EcoCircuit is a digital platform designed to simplify
            responsible e-waste disposal and connect individuals with recycling services.
          </p>
          <div className="hero-btns">
            <button type="button" className="btn btn-teal" onClick={() => navigate('/user')}>
              Recycle Your E-Waste →
            </button>
            <button type="button" className="btn btn-outline" onClick={scrollToHow}>
              Learn How It Works
            </button>
          </div>
        </div>

        <div className="hero-r">
          <img
            src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1000&q=80"
            alt="Sorted electronic components prepared for responsible recycling"
          />
          <div className="hero-r-ov" />
          <div className="hero-card">
            <div className="hc-lbl">Prototype Valuation Model</div>
            <div className="hc-val">Category-Based</div>
            <div className="hc-sub">
              Estimate device value by category and weight before scheduling a pickup request.
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS STRIP */}
      <div className="mq" aria-hidden="true">
        <div className="mq-track">
          <div className="mq-item"><div className="mq-dot" />Responsible E-Waste Disposal</div>
          <div className="mq-item"><div className="mq-dot" />Student-Led Sustainability Prototype</div>
          <div className="mq-item"><div className="mq-dot" />Indore Campus &amp; Household Context</div>
          <div className="mq-item"><div className="mq-dot" />Category-Based Valuation</div>
          <div className="mq-item"><div className="mq-dot" />Organized Pickup Scheduling</div>
          <div className="mq-item"><div className="mq-dot" />Environmental Awareness</div>
          <div className="mq-item"><div className="mq-dot" />Responsible E-Waste Disposal</div>
          <div className="mq-item"><div className="mq-dot" />Student-Led Sustainability Prototype</div>
          <div className="mq-item"><div className="mq-dot" />Indore Campus &amp; Household Context</div>
          <div className="mq-item"><div className="mq-dot" />Category-Based Valuation</div>
          <div className="mq-item"><div className="mq-dot" />Organized Pickup Scheduling</div>
          <div className="mq-item"><div className="mq-dot" />Environmental Awareness</div>
        </div>
      </div>

      {/* AUDIENCE ROLES */}
      <section className="roles" id="roles">
        <div className="lbl">Who EcoCircuit Serves</div>
        <h2 className="sh sh-lg">Two portals, one shared goal.</h2>
        <div className="role-grid">
          <div className="role-card rc-u" onClick={() => navigate('/user')}>
            <div className="rc-img">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                alt="Household electronic items ready for collection"
              />
              <div className="rc-tint" />
            </div>
            <div className="rc-body">
              <h3>Students, Households &amp; Individuals</h3>
              <p>
                Have unused phones, chargers, batteries, or computer peripherals stored away? Estimate their
                indicative value, submit a pickup request, and keep track of your prototype points.
              </p>
              <div className="rc-cta">
                Open Valuation &amp; Pickup Form <span>→</span>
              </div>
            </div>
          </div>

          <div className="role-card rc-b" onClick={() => navigate('/recycler')}>
            <div className="rc-img">
              <img
                src="https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=800&q=80"
                alt="Electronic waste sorting and partner workflow"
              />
              <div className="rc-tint" />
            </div>
            <div className="rc-body">
              <h3>Recycling Partners</h3>
              <p>
                Explore how recycling partners can view incoming collection requests, review categorized
                item weights, and manage collection workflows in an organized dashboard.
              </p>
              <div className="rc-cta">
                Explore Partner Dashboard <span>→</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACCEPTED CATEGORIES */}
      <section className="cats" id="cats">
        <div className="lbl">Supported Device Categories</div>
        <h2 className="sh sh-lg">Electronics we help categorize.</h2>
        <p className="sub" style={{ marginTop: '10px', maxWidth: '620px' }}>
          Select from common household and student electronics to view sample prototype valuation rates
          before submitting a collection request.
        </p>
        <div className="cats-grid">
          <div className="cat fade" onClick={() => navigate('/user')}>
            <div className="cat-img">
              <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80" alt="Smartphones and tablets" />
            </div>
            <div className="cat-body">
              <div className="cat-name">Smartphones &amp; Tablets</div>
              <div className="cat-rate">Sample rate: ₹90 / kg</div>
            </div>
            <div className="cat-tag">Common item</div>
          </div>

          <div className="cat fade d1" onClick={() => navigate('/user')}>
            <div className="cat-img">
              <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80" alt="Laptops and computers" />
            </div>
            <div className="cat-body">
              <div className="cat-name">Laptops &amp; Computers</div>
              <div className="cat-rate">Sample rate: ₹70 / kg</div>
            </div>
          </div>

          <div className="cat fade d2" onClick={() => navigate('/user')}>
            <div className="cat-img">
              <img
                src="https://cdn.thewirecutter.com/wp-content/media/2022/12/lightningcables-2048px-2460-2x1-1.jpg?auto=webp&quality=75&crop=1.91:1&width=1200"
                alt="Cables and chargers"
              />
            </div>
            <div className="cat-body">
              <div className="cat-name">Cables &amp; Chargers</div>
              <div className="cat-rate">Sample rate: ₹35 / kg</div>
            </div>
          </div>

          <div className="cat fade d3" onClick={() => navigate('/user')}>
            <div className="cat-img">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR25t0C6k9sV0CxEkKhoPmvDOTdX2lqmR1Dow&s"
                alt="Batteries and power banks"
              />
            </div>
            <div className="cat-body">
              <div className="cat-name">Batteries &amp; Power Banks</div>
              <div className="cat-rate">Sample rate: ₹30 / kg</div>
            </div>
          </div>

          <div className="cat fade" onClick={() => navigate('/user')}>
            <div className="cat-img">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Cptvdisplay.jpg/500px-Cptvdisplay.jpg"
                alt="Televisions and monitors"
              />
            </div>
            <div className="cat-body">
              <div className="cat-name">Televisions &amp; Monitors</div>
              <div className="cat-rate">Sample rate: ₹20 / kg</div>
            </div>
          </div>

          <div className="cat fade d1" onClick={() => navigate('/user')}>
            <div className="cat-img">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIKuBJBGDaupe7GXpG4q5hXhUp5CYw2UoZlg&s"
                alt="Keyboards, mice, and peripherals"
              />
            </div>
            <div className="cat-body">
              <div className="cat-name">Keyboards, Mice &amp; Peripherals</div>
              <div className="cat-rate">Sample rate: ₹18 / kg</div>
            </div>
          </div>

          <div className="cat fade d2" onClick={() => navigate('/user')}>
            <div className="cat-img">
              <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&q=80" alt="Circuit boards and components" />
            </div>
            <div className="cat-body">
              <div className="cat-name">Circuit Boards &amp; Components</div>
              <div className="cat-rate">Sample rate: ₹120 / kg</div>
            </div>
            <div className="cat-tag cat-tag-o">High recovery</div>
          </div>

          <div className="cat fade d3" onClick={() => navigate('/user')}>
            <div className="cat-img">
              <img src="https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=500&q=80" alt="Small kitchen and home appliances" />
            </div>
            <div className="cat-body">
              <div className="cat-name">Kitchen &amp; Home Appliances</div>
              <div className="cat-rate">Sample rate: ₹15 / kg</div>
            </div>
          </div>
        </div>
        <div style={{ marginTop: '32px' }}>
          <button type="button" className="btn btn-teal" onClick={() => navigate('/user')}>
            Estimate Your E-Waste →
          </button>
        </div>
      </section>

      {/* PROBLEM STATEMENT */}
      <section className="impact" id="impact">
        <div className="lbl lbl-w">Problem Statement</div>
        <h2 className="sh sh-lg sh-w">Why responsible e-waste management matters.</h2>
        <div className="imp-grid">
          <div className="ic fade">
            <div className="ic-num">01 · Household Waste</div>
            <h4>Discarded devices in regular trash</h4>
            <p>
              Discarded electronic devices such as smartphones, laptops, chargers, batteries, and computer
              accessories often enter general household waste instead of dedicated collection channels.
            </p>
          </div>
          <div className="ic fade d1">
            <div className="ic-num">02 · Environmental &amp; Health Risk</div>
            <h4>Pollution and lost materials</h4>
            <p>
              Improper disposal can contribute to environmental pollution, waste valuable recoverable
              materials, and create health hazards when hazardous components are mishandled.
            </p>
          </div>
          <div className="ic fade d2">
            <div className="ic-num">03 · Awareness Gap</div>
            <h4>Limited visibility into safe options</h4>
            <p>
              Many individuals also lack awareness about responsible disposal methods and convenient recycling
              options. EcoCircuit explores a technology-driven approach to addressing these challenges.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how" id="how">
        <div className="lbl">How It Works</div>
        <h2 className="sh sh-lg">Four simple steps in the EcoCircuit workflow.</h2>
        <div className="how-grid">
          <div className="how-step fade">
            <div className="how-num">1</div>
            <h4>Identify Your Electronics</h4>
            <p>Select the electronic devices that you want to dispose of responsibly.</p>
          </div>
          <div className="how-step hs-act fade d1">
            <div className="how-num">2</div>
            <h4>Check Estimated Value</h4>
            <p>Get an estimated value based on the available device categories and valuation process.</p>
          </div>
          <div className="how-step fade d2">
            <div className="how-num">3</div>
            <h4>Schedule a Pickup</h4>
            <p>Submit your collection request using the available scheduling options.</p>
          </div>
          <div className="how-step fade d3">
            <div className="how-num">4</div>
            <h4>Recycle Responsibly</h4>
            <p>Follow the existing collection and recycling workflow through to completion.</p>
          </div>
        </div>
      </section>

      {/* ENVIRONMENTAL BENEFITS */}
      <section className="rewards" id="benefits">
        <div className="rew-img">
          <img
            src="https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=800&q=80"
            alt="Sustainable electronics recovery and environmental care"
          />
          <div className="rew-tint" />
          <div className="rew-pills">
            <div className="rpill"><div className="rpd" />Reduce E-Waste</div>
            <div className="rpill"><div className="rpd" />Recover Materials</div>
            <div className="rpill"><div className="rpd" />Safe Disposal</div>
            <div className="rpill"><div className="rpd" />Public Awareness</div>
          </div>
        </div>

        <div className="rew-content">
          <div className="lbl">Environmental Benefits</div>
          <h2 className="sh sh-md">Designed around sustainability and awareness.</h2>

          <div className="rw-row">
            <div className="rw-icon">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                <path
                  d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                  stroke="#347855"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="rw-text">
              <h4>Reducing electronic waste &amp; encouraging responsible disposal</h4>
              <p>
                Encourages students and households to separate obsolete electronics from everyday trash and
                route them toward structured recycling workflows.
              </p>
            </div>
          </div>

          <div className="rw-row">
            <div className="rw-icon">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="#347855" strokeWidth="2" />
                <path d="M12 6v6l4 2" stroke="#347855" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div className="rw-text">
              <h4>Recovering valuable materials &amp; supporting sustainable consumption</h4>
              <p>
                Electronics contain reusable metals and components. Responsible recovery reduces pressure on
                raw resource extraction and supports circular consumption habits.
              </p>
            </div>
          </div>

          <div className="rw-row">
            <div className="rw-icon">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                <rect x="2" y="5" width="20" height="14" rx="2" stroke="#347855" strokeWidth="2" />
                <path d="M2 10h20" stroke="#347855" strokeWidth="2" />
              </svg>
            </div>
            <div className="rw-text">
              <h4>Increasing environmental awareness with transparent point estimates</h4>
              <p>
                The prototype valuation calculator and wallet view demonstrate how clear incentives can
                motivate participation alongside environmental education.
              </p>
            </div>
          </div>

          <button type="button" className="btn btn-teal" onClick={() => navigate('/user')} style={{ width: 'fit-content' }}>
            Try the Valuation Calculator →
          </button>
        </div>
      </section>

      {/* ABOUT THE PROJECT */}
      <section className="aware" id="about">
        <div>
          <div className="lbl lbl-w">About EcoCircuit</div>
          <div className="aw-h">A student-led digital platform for sustainable e-waste management.</div>
          <div className="aw-p">
            EcoCircuit is a student-led environmental sustainability project developed to explore how digital
            technology can simplify electronic waste collection and responsible disposal. The platform brings
            together waste generators and recycling partners through an organized digital interface, making
            the process of identifying, valuing, and managing electronic waste more accessible. Our goal is
            to encourage responsible consumption and contribute towards a cleaner environment.
          </div>
        </div>
        <div className="aw-tags">
          <div className="aw-tag">
            <span aria-hidden="true">🌱</span>
            <span>Student-Led Sustainability Prototype</span>
          </div>
          <div className="aw-tag">
            <span aria-hidden="true">📍</span>
            <span>Contextualized for Indore, Madhya Pradesh</span>
          </div>
          <div className="aw-tag">
            <span aria-hidden="true">♻️</span>
            <span>Bridging Individuals &amp; Recycling Partners</span>
          </div>
        </div>
      </section>

      {/* MISSION, VISION & PROTOTYPE SCOPE */}
      <section className="testi" id="mission">
        <div className="lbl">Purpose &amp; Scope</div>
        <h2 className="sh sh-md">Mission, vision, and prototype transparency.</h2>
        <div className="testi-grid">
          <div className="tc fade">
            <span className="tc-tag">Mission</span>
            <h3>Accessible Disposal</h3>
            <p className="tc-text">
              To make responsible electronic waste disposal simpler, more accessible, and more transparent
              through digital technology.
            </p>
          </div>
          <div className="tc fade d1">
            <span className="tc-tag">Vision</span>
            <h3>Circular Electronics</h3>
            <p className="tc-text">
              A future where electronic devices are reused, recovered, and recycled responsibly instead of
              being unnecessarily discarded.
            </p>
          </div>
          <div className="tc fade d2">
            <span className="tc-tag">Prototype Status</span>
            <h3>Academic Demonstration</h3>
            <p className="tc-text">
              EcoCircuit is a college-level prototype demonstrated for Indore, Madhya Pradesh. Sample
              valuation rates, partner cards, and wallet actions illustrate the digital flow rather than
              live commercial pickup operations.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="ft">
          <div className="fb">
            <EcoLogo size={32} dark />
            <p>
              EcoCircuit is a student-led sustainability project exploring digital solutions for responsible
              electronic waste management.
            </p>
            <p className="fb-tag">Better Technology. Less Waste. Greener Future.</p>
          </div>

          <div className="fc">
            <h5>For Individuals</h5>
            <a onClick={() => navigate('/user')}>Schedule Pickup</a>
            <a onClick={() => document.getElementById('cats')?.scrollIntoView({ behavior: 'smooth' })}>
              Accepted E-Waste
            </a>
            <a onClick={() => document.getElementById('benefits')?.scrollIntoView({ behavior: 'smooth' })}>
              Environmental Benefits
            </a>
          </div>

          <div className="fc">
            <h5>For Partners</h5>
            <a onClick={() => navigate('/recycler')}>Partner Dashboard</a>
            <a onClick={() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })}>
              How It Works
            </a>
          </div>

          <div className="fc">
            <h5>Project Info</h5>
            <a onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
              About EcoCircuit
            </a>
            <a onClick={() => document.getElementById('mission')?.scrollIntoView({ behavior: 'smooth' })}>
              Mission &amp; Vision
            </a>
            <p>Indore, Madhya Pradesh, India</p>
          </div>
        </div>

        <div className="fb-bot">
          <p>© 2026 EcoCircuit · Student-Led Environmental Sustainability Prototype</p>
          <p>Developed on top of ReWire (AsifQamar/rewire-app)</p>
        </div>
      </footer>
    </div>
  );
}

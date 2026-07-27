import hero from '../assets/avsa-hero.png';
import ServiceCard from '../components/ServiceCard';

export default function Home({ setPage }) {
  return <main>
    <section className="hero">
      <img src={hero} alt="Editorial portrait by Avsa Studio"/>
      <div className="hero-copy"><span className="eyebrow light">Portrait · Brand · Editorial</span><h1>Stories, held<br/>in <em>light.</em></h1><p>Intentional photography for people, brands, and moments that deserve to be remembered.</p><button onClick={() => setPage('Booking')}>Reserve your session ↗</button></div>
      <span className="vertical-note">New York / Worldwide</span><span className="image-count">01 / 04</span>
    </section>

    <section className="service-index" aria-label="Featured services">
      {['Portrait sessions', 'Brand stories', 'Intimate events'].map((item, index) =>
        <button key={item} onClick={() => setPage('Services')}><span>0{index + 1}</span>{item}<b>→</b></button>
      )}
    </section>

    <section className="featured-service">
      <div className="service-rail"><span>Service · 01</span></div>
      <div className="featured-copy">
        <span className="eyebrow">01 · Signature session</span>
        <h2>Editorial<br/><em>portraiture.</em></h2>
        <div className="featured-details">
          <div><p>A considered portrait experience for artists, founders, families, and anyone ready to be seen with intention.</p><button onClick={() => setPage('Services')}>Discover portraits ↗</button></div>
          <div><span className="eyebrow">Included</span><ul><li>Creative consultation</li><li>Wardrobe guidance</li><li>Up to two hours</li><li>Private edited gallery</li></ul></div>
        </div>
      </div>
      <div className="placeholder-image placeholder-one"><img src={hero} alt="Avsa portrait session preview"/><span>Your image · 02</span></div>
    </section>

    <section className="press"><span className="eyebrow">As seen in</span><div><strong>VOGUE</strong><strong>Kinfolk</strong><strong>the cut</strong><strong>goop</strong></div></section>
    <section className="manifesto"><span className="eyebrow">The Avsa approach</span><p>We create photographs with <em>presence</em>—quietly cinematic, honest, and unmistakably yours.</p></section>

    <section className="services">
      <div className="section-heading"><span className="eyebrow">Ways to work together</span><h2>Choose your<br/><em>story.</em></h2></div>
      <div>
        <ServiceCard number="01" title="Portraits" copy="Editorial sessions shaped around your point of view, with gentle direction from start to finish." price="From $650" onBook={() => setPage('Booking')}/>
        <ServiceCard number="02" title="Brand stories" copy="A considered image library for founders and brands with something meaningful to say." price="From $1,400" onBook={() => setPage('Booking')}/>
        <ServiceCard number="03" title="Intimate events" copy="Unobtrusive coverage of gatherings, celebrations, and the moments between moments." price="From $1,850" onBook={() => setPage('Booking')}/>
      </div>
    </section>

    <section className="selected-work">
      <div className="work-image placeholder-image"><img src={hero} alt="Selected Avsa Studio work"/><span>Your image · 03</span></div>
      <div className="work-note"><span className="eyebrow">Selected story · 01/03</span><blockquote>“Every frame felt less like a pose and more like a memory.”</blockquote><button onClick={() => setPage('Portfolio')}>View the story ↗</button></div>
    </section>
    <section className="quote"><span className="quote-mark">“</span><blockquote>She made the room feel still. Every image looks like us—only more honest.</blockquote><span className="eyebrow">Maya & Julian · Brooklyn</span></section>
    <section className="process"><div className="section-heading"><span className="eyebrow">The process</span><h2>Simple by<br/><em>design.</em></h2></div><div className="steps">{[['01','Share your vision'],['02','Plan the details'],['03','Make the work'],['04','Receive your gallery']].map(([n,t])=><div key={n}><span>{n}</span><h4>{t}</h4><p>Thoughtful guidance, clear communication, no guesswork.</p></div>)}</div></section>
  </main>;
}

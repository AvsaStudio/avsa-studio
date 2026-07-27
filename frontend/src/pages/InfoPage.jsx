const copy = {
  Services: ['Ways to work together.', 'Portraits, brand campaigns, intimate events, and studio hire—each built around thoughtful preparation and images with a long life.'],
  Portfolio: ['Selected stories.', 'An evolving edit of honest portraits, measured campaigns, and celebrations photographed with a quiet eye.'],
  Studio: ['A room made for light.', 'Our Brooklyn studio is a warm, flexible canvas with north-facing windows, textured surfaces, and everything needed to settle in.'],
  About: ['Observation over performance.', 'Avsa Studio is an independent photography practice creating deliberate images in New York and worldwide.'],
  Pricing: ['Clear, considered packages.', 'Portrait sessions begin at $650, brand stories at $1,400, and intimate event coverage at $1,850. Every proposal is tailored to the work.'],
  Locations: ['Brooklyn and beyond.', 'Work with us at our natural-light Brooklyn studio, elsewhere in New York City, or at a destination meaningful to you.'],
  Reviews: ['Words from our clients.', 'Clients remember a calm room, thoughtful direction, and photographs that feel unmistakably like them.'],
  Contact: ['Start a conversation.', 'For commissions, collaborations, press, and general questions, write to hello@avsastudio.com.'],
  NotFound: ['This page wandered off.', 'The page you requested does not exist, but the studio is still here.']
};

export default function InfoPage({ page, setPage }) {
  const [title, body] = copy[page] || copy.NotFound;
  const words = title.split(' ');
  return <main className="info-page"><section className="page-intro">
    <span className="eyebrow">Avsa Studio · {page === 'NotFound' ? '404' : page}</span>
    <h1>{words.slice(0,-1).join(' ')}<br/><em>{words.at(-1)}</em></h1>
    <p>{body}</p>
    {page === 'Contact' && <p><a href="mailto:hello@avsastudio.com">hello@avsastudio.com</a></p>}
    <button className="primary" onClick={() => setPage(page === 'NotFound' ? 'Home' : 'Booking')}>{page === 'NotFound' ? 'Return home' : 'Book a session'} <span>↗</span></button>
  </section></main>;
}

import { Star } from 'lucide-react';

const reviews = [
  { name: "Sarah J.", text: "The best burger I've ever had. Period. The Anti-Gravity sauce is out of this world.", rating: 5 },
  { name: "Michael T.", text: "A Michelin-star experience in a burger. The flavors are incredibly balanced.", rating: 5 },
  { name: "Emma W.", text: "I drove two hours just to try this, and it exceeded every expectation.", rating: 5 },
  { name: "David L.", text: "The crispiness of the bun and the juiciness of the patty... absolute perfection.", rating: 5 },
  { name: "Sophia K.", text: "It's not just a meal, it's an event. The presentation alone is worth 5 stars.", rating: 5 }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="section" style={{ overflow: 'hidden', background: 'var(--color-black)' }}>
      <div className="container" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 className="title-section" style={{ color: 'var(--color-white)' }}>
          <span className="text-orange">CUSTOMER</span> REVIEWS
        </h2>
      </div>

      <div className="ticker-wrapper" style={{ position: 'relative', width: '100vw', overflow: 'hidden', padding: '2rem 0' }}>
        <div className="ticker-track" style={{ display: 'flex', width: 'fit-content', animation: 'ticker 30s linear infinite' }}>
          {/* Double the array for seamless infinite scroll */}
          {[...reviews, ...reviews].map((review, i) => (
            <div 
              key={i} 
              className="glass-panel testimonial-card"
              style={{
                width: '400px',
                padding: '2.5rem',
                margin: '0 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                flexShrink: 0,
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
            >
              <div style={{ display: 'flex', gap: '0.2rem', color: 'var(--color-orange)' }}>
                {[...Array(review.rating)].map((_, j) => <Star key={j} fill="currentColor" size={20} />)}
              </div>
              <p className="text-body" style={{ fontStyle: 'italic', color: 'var(--color-white)', fontSize: '1.1rem', flex: 1 }}>
                "{review.text}"
              </p>
              <h4 style={{ fontFamily: 'var(--font-anton)', color: 'var(--color-gray)', letterSpacing: '1px' }}>
                - {review.name}
              </h4>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-50%)); }
        }
        .ticker-wrapper:hover .ticker-track {
          animation-play-state: paused;
        }
        .testimonial-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 10px 30px rgba(255, 122, 0, 0.1);
          border-color: rgba(255, 122, 0, 0.3);
        }
      `}</style>
    </section>
  );
}

const heroPhotos = [
  '/assets/hero/hero-1.jpg',
  '/assets/hero/hero-2.jpg',
  '/assets/hero/hero-3.jpg',
  '/assets/hero/hero-4.jpg',
  '/assets/hero/hero-5.jpg',
  '/assets/hero/hero-6.jpg',
  '/assets/hero/hero-7.jpg',
]

export default function HeroPhotos() {
  return (
    <section className="relative h-screen min-h-[640px] overflow-hidden">
      <div className="absolute inset-0 bg-ink">
        {heroPhotos.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className="hero-slide-img absolute inset-0 w-full h-full object-cover object-top opacity-0"
            style={{
              filter: 'sepia(0.4) saturate(0.65) contrast(1.05) brightness(0.9)',
              animationDelay: `${-i * 4}s, ${-i * 4}s`,
            }}
          />
        ))}
      </div>
      {/* fade into the paper background at the bottom edge */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(180deg, transparent 78%, #F3E9D3 100%)' }}
      />
    </section>
  )
}

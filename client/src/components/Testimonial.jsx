const Testimonial = () => {
  const cardsData = [
  {
    image: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200',
    name: 'Briar Martin',
    handle: '@neilstellar',
    comment: 'HawkAI completely changed how I work. It’s fast, accurate, and incredibly intuitive.',
  },
  {
    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200',
    name: 'Avery Johnson',
    handle: '@averywrites',
    comment: 'I’ve tried many AI tools, but HawkAI stands out for its clean UI and real-world usefulness.',
  },
  {
    image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60',
    name: 'Jordan Lee',
    handle: '@jordantalks',
    comment: 'HawkAI saves me hours every week. It genuinely feels like a smart assistant on demand.',
  },
  {
    image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60',
    name: 'Sophia Nguyen',
    handle: '@sophiaai',
    comment: 'Simple, powerful, and reliable. HawkAI is exactly what modern SaaS should feel like.',
  },
  {
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=60',
    name: 'Daniel Carter',
    handle: '@dcarterdev',
    comment: 'The speed and accuracy of HawkAI impressed me right away. It fits perfectly into my workflow.',
  },
  {
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=60',
    name: 'Emily Rodriguez',
    handle: '@emwrites',
    comment: 'HawkAI feels thoughtfully designed. No clutter, no confusion—just results.',
  },
  {
    image: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=200&auto=format&fit=crop&q=60',
    name: 'Marcus Brown',
    handle: '@marcusbuilds',
    comment: 'I didn’t expect to rely on it daily, but HawkAI quickly became part of my routine.',
  },
  {
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&auto=format&fit=crop&q=60',
    name: 'Lena Fischer',
    handle: '@lenatech',
    comment: 'HawkAI delivers consistent value without overcomplicating things. That’s rare.',
  },
];


  const CreateCard = ({ card }) => (

    <div className="mx-4 w-72 shrink-0 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-center gap-3">
        <img
          src={card.image}
          alt={card.name}
          className="h-11 w-11 rounded-full object-cover"
          loading="lazy"
        />

        <div className="flex flex-col">
          <div className="flex items-center gap-1 text-sm font-medium text-white">
            {card.name}
            <svg
              className="fill-blue-500"
              width="14"
              height="14"
              viewBox="0 0 12 12"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M4.555.72a4 4 0 0 1-.297.24c-.179.12-.38.202-.59.244a4 4 0 0 1-.38.041c-.48.039-.721.058-.922.129a1.63 1.63 0 0 0-.992.992c-.071.2-.09.441-.129.922a4 4 0 0 1-.041.38 1.6 1.6 0 0 1-.245.59c-.052.078-.114.151-.239.297-.313.368-.47.551-.56.743-.213.444-.213.96 0 1.404.09.192.247.375.56.743.125.146.187.219.24.297.12.179.202.38.244.59.018.093.026.189.041.38.039.48.058.721.129.922.163.464.528.829.992.992.2.071.441.09.922.129.191.015.287.023.38.041.21.042.411.125.59.245.078.052.151.114.297.239.368.313.551.47.743.56.444.213.96.213 1.404 0 .192-.09.375-.247.743-.56.146-.125.219-.187.297-.24.179-.12.38-.202.59-.244a4 4 0 0 1 .38-.041c.48-.039.721-.058.922-.129.464-.163.829-.528.992-.992.071-.2.09-.441.129-.922a4 4 0 0 1 .041-.38c.042-.21.125-.411.245-.59.052-.078.114-.151.239-.297.313-.368.47-.551.56-.743.213-.444.213-.96 0-1.404-.09-.192-.247-.375-.56-.743a4 4 0 0 1-.24-.297 1.6 1.6 0 0 1-.244-.59 3 3 0 0 1-.041-.38c-.039-.48-.058-.721-.129-.922a1.63 1.63 0 0 0-.992-.992c-.2-.071-.441-.09-.922-.129a4 4 0 0 1-.38-.041 1.6 1.6 0 0 1-.59-.245A3 3 0 0 1 7.445.72C7.077.407 6.894.25 6.702.16a1.63 1.63 0 0 0-1.404 0c-.192.09-.375.247-.743.56"
              />
            </svg>
          </div>
          <span className="text-xs text-white/50">{card.handle}</span>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-white/60">
        “{card.comment}”
      </p>
    </div>
  );

  return (
    <>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }

        .marquee {
          animation: marquee 30s linear infinite;
        }

        .marquee:hover {
          animation-play-state: paused;
        }

        .reverse {
          animation-direction: reverse;
        }
      `}</style>
      <div className="mx-auto max-w-5xl px-4 text-center">
    <h2 className="text-5xl font-semibold tracking-tight text-white">
      Loved by creators
    </h2>
    <p className="mt-3 text-sm text-white/50 max-w-2xl mx-auto mb-6">
      Thousands of developers, founders, and creators use HawkAI every day to
      work faster, think smarter, and build better.
    </p>
  </div >
      {[false, true].map((reverse, i) => (
        <div
          key={i}
          className="relative mx-auto max-w-5xl overflow-hidden"
        >
          <div
            className={`marquee flex min-w-[200%] py-8 ${
              reverse ? 'reverse' : ''
            }`}
          >
            {[...cardsData, ...cardsData].map((card, idx) => (
              <CreateCard key={`${i}-${idx}`} card={card} />
            ))}
          </div>
        </div>
      ))}
    </>
  );
};

export default Testimonial;

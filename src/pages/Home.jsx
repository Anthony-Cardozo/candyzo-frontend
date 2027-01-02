import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import products, { imageFor } from '../data/products';
import './home.css';

// Real comments from Instagram, shown without usernames. Each gets a candy as its picture.
const COMMENTS = [
  ['gushers', 'OMG THAT CANDY IS SO GOOD🤤😫🔥'],
  ['peach-rings', 'BUY ME ONE PLS😫🙏'],
  ['gummy-worms', 'W business making business moves'],
  ['watermelon-rings', 'Mouth full of Caradozo🤤🤤'],
  ['gummy-bears', "Sheeeeeesh, that's my guy 😩"],
];

const LABELS = [
  ['label-none', [1100, 825], 'No label', 'Plain clear tubs', 'Clear tubs with no label packed in a yellow box'],
  ['label-chilitos-locos', [600, 800], 'Chilitos Locos', 'Our first label', 'A pile of pouches with Chilitos Locos labels'],
  ['label-enchilados', [600, 800], 'Enchilados', 'With our Instagram and a QR code', 'Tubs with yellow Enchilados labels'],
  ['label-cardozo', [975, 1300], 'Cardozo Enchilados', 'Our family name, with every flavor labeled', 'Six stacks of tubs with Cardozo Enchilados labels, one flavor each'],
];

// Left %, width and length of each drip along the top of the page.
const DRIPS = [
  [3, 34, 26], [9, 20, 44], [16, 46, 18], [27, 26, 58], [38, 38, 24],
  [52, 22, 40], [63, 50, 16], [74, 24, 62], [84, 36, 28], [93, 28, 46],
];

const clamp = (n) => Math.max(0, Math.min(1, n));
const story = (name) => `/images/story/${name}.webp`;

// size is [width, height] of the file, so the page holds the space while the photo loads.
const Photo = ({ src, alt, size, className }) => (
  <img className={className} src={src} alt={alt} width={size[0]} height={size[1]} loading="lazy" decoding="async" />
);

// --coat (0 to 1) covers the candy in chamoy during the opening; --page drives the drips.
function useStoryScroll(root, opening, end, button) {
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const view = window.innerHeight;
      const box = opening.current.getBoundingClientRect();
      const page = document.documentElement.scrollHeight - view;
      root.current.style.setProperty('--coat', clamp(-box.top / (box.height - view * 1.15) || 0));
      root.current.style.setProperty('--page', clamp(window.scrollY / page || 0));
      button.current.classList.toggle('off', end.current.getBoundingClientRect().top < view * 0.8);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [root, opening, end, button]);
}

// Comments pop in once the chat is on screen. Without support, or with reduced motion, they just show.
function useReveal(list) {
  useEffect(() => {
    const el = list.current;
    if (!('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    el.classList.add('wait');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.remove('wait');
        observer.disconnect();
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [list]);
}

export default function Home() {
  const root = useRef(null);
  const opening = useRef(null);
  const end = useRef(null);
  const button = useRef(null);
  const chat = useRef(null);
  useStoryScroll(root, opening, end, button);
  useReveal(chat);

  return (
    <main className="story" ref={root}>
      <div className="drip" aria-hidden="true">
        {DRIPS.map(([left, width, length]) => (
          <i key={left} style={{ left: `${left}%`, width, '--length': `${length}px` }} />
        ))}
      </div>

      <section className="opening" ref={opening}>
        <div className="stage">
          <div className="cup">
            <img src={story('rings-plain')} alt="" fetchPriority="high" />
            <img className="coat" src={story('rings-coated')} alt="Watermelon rings turning red as chamoy covers them" />
          </div>
        </div>
        <div className="steps">
          <div>
            <h1>It started<br /> with one<br /> taste.</h1>
            <p>I first tried this candy at a local fruteria, and I wanted to see if I could make it myself.</p>
          </div>
          <div>
            <h2>I made some for a family cookout.</h2>
            <p>After that I kept experimenting.</p>
          </div>
          <div>
            <h2>Every batch got a little better.</h2>
            <p>I listened to what people told me, trusted my own taste, and kept changing the flavor.</p>
          </div>
          <div>
            <h2>It was a lot of small moments.</h2>
            <p>It never clicked all at once. People's reactions, one after another, are what kept it going.</p>
          </div>
        </div>
      </section>

      <section className="tone-1">
        <div className="grid sharing">
          <div className="narrow">
            <Photo className="photo" src={story('stacked-tubs')} size={[1027, 1100]} alt="Clear tubs of chamoy candy stacked on a kitchen counter" />
          </div>
          <div className="wide">
            <h2>Then we started sharing it.</h2>
            <p>
              In January 2024 we put up our first post. We kept filming how the candy gets made for
              Instagram and TikTok, and people started talking back.
            </p>
            <ul className="chat" ref={chat} aria-label="Real comments from our Instagram">
              {COMMENTS.map(([slug, text], i) => (
                <li key={slug} style={{ '--i': i }}>
                  <img src={imageFor({ slug })} alt="" loading="lazy" decoding="async" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <p className="source">Real comments from our Instagram</p>
          </div>
        </div>
      </section>

      <section className="tone-2">
        <div className="grid">
          <div className="half">
            <h2>From family and friends to quinceañeras.</h2>
            <p>
              I started out making it for family and friends. Then came little parties and
              quinceañeras, with jars set out on the tables.
            </p>
          </div>
          <div className="half">
            <Photo className="photo" src={story('party-jars')} size={[982, 1100]} alt="Jars of candy with rose gold lids beside red roses on a party table" />
          </div>
        </div>
      </section>

      <section className="tone-3">
        <div className="grid">
          <div className="full">
            <h2>We kept redoing the packaging.</h2>
            <p>
              We cared about every detail, so the name, the label and the container all changed until
              it felt like ours.
            </p>
          </div>
          <ol className="labels">
            {LABELS.map(([file, size, name, note, alt]) => (
              <li key={file} className={file}>
                <Photo src={story(file)} size={size} alt={alt} />
                <b>{name}</b>
                {note}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="tone-4">
        <div className="grid">
          <div className="half">
            <Photo className="photo" src={story('paletero-mural')} size={[925, 1200]} alt="A Cardozo tub held up in front of the El Paletero mural" />
          </div>
          <div className="half">
            <h2>It started at a fruteria. Then we were selling at one.</h2>
            <p>In August 2024 we brought our candy to El Paletero Fruteria y Antojitos.</p>
            <Photo className="photo below" src={story('paletero-counter')} size={[1100, 541]} alt="Rows of candy tubs stacked on the counter at El Paletero" />
          </div>
        </div>
      </section>

      <section className="tone-5">
        <div className="grid">
          <div className="full">
            <h2>We set up our own table.</h2>
            <p>We did small pop-ups with samples out, so people could try it before they picked one.</p>
          </div>
          <div className="full pair">
            <Photo className="photo" src="/images/andrew-stall.webp" size={[1100, 969]} alt="Andrew giving two thumbs up behind a table of candy tubs at a pop-up" />
            <Photo className="photo" src={story('samples')} size={[794, 900]} alt="A plate of candy samples with toothpicks on the Cardozo banner" />
          </div>
          <div className="narrow">
            <Photo className="photo" src="/images/fundraiser.webp" size={[825, 1100]} alt="A board of Cardozo Enchilados flyers with a UTD pennant" />
          </div>
          <div className="wide">
            <h2 className="small">We partnered with a club at UTD.</h2>
            <p>
              In April 2025 we joined Child Learning UTD for a fundraiser supporting Children's Health
              in Dallas.
            </p>
            <h2 className="small gap">Andrew helped us sell it.</h2>
            <p>Most of his sales were at schools.</p>
          </div>
        </div>
      </section>

      <section className="tone-6 trip">
        <p>One order even went from</p>
        <h2 aria-label="Dallas, TX to Seattle, WA">
          Dallas, TX
          <span className="to"> to </span>
          <span className="nowrap"><i aria-hidden="true" />Seattle, WA</span>
        </h2>
      </section>

      <section className="tone-6">
        <div className="grid">
          <h2 className="full">Everything we make.</h2>
          <ul className="candies">
            {products.map((product) => (
              <li key={product.slug}>
                <Link to={`/candies/${product.slug}`}>
                  <img src={imageFor(product)} alt="" loading="lazy" decoding="async" />
                  {product.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="end" ref={end}>
        <img src="/logo001.png" alt="" width="436" height="428" loading="lazy" />
        <h2>Need candy for a party?</h2>
        <p>
          We're not taking regular orders right now, but we'd love to make some for your event. Tell us
          the date and about how many people.
        </p>
        <Link to="/contact" className="ask">Ask about your event</Link>
      </section>

      <Link to="/contact" className="ask stick" ref={button}>Ask about your event</Link>
    </main>
  );
}

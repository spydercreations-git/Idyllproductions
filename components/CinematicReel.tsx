import React from 'react';
import FlexCarouselJs from './FlexCarousel/FlexCarousel';

const FlexCarousel = FlexCarouselJs as React.ComponentType<Record<string, unknown>>;

// The text is part of each image, so it bends with the card. Keep `alt` the same as that text.
const CARDS = [
  { src: '/reel/coffee.jpg', alt: 'Enjoy your coffee. We’re on the edit.' },
  { src: '/reel/found.jpg', alt: 'Looking for an editor? You found us.' },
  { src: '/reel/scroll.jpg', alt: 'Hooks that make people stop scrolling.' },
  { src: '/reel/phone.jpg', alt: 'Made to be watched here.' },
  { src: '/reel/ideas.jpg', alt: 'You bring the idea. We bring the edit.' },
  { src: '/reel/lookup.jpg', alt: 'Videos that make everyone look up.' },
  { src: '/reel/shave.jpg', alt: 'Videos people watch, even mid shave.' },
  { src: '/reel/brief.jpg', alt: 'One brief is all we need to start.' },
];

/** Answers the "Does this sound like you?" section above it. */
const CinematicReel: React.FC = () => (
  <section className="relative z-10 pt-4 sm:pt-6 overflow-hidden bg-white">
    <div className="text-center px-4 sm:px-6">
      <h2 className="font-sf-pro text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-slate-900">
        Here&apos;s how it feels <span className="heading-accent whitespace-nowrap">with Idyll</span>
      </h2>
    </div>
    {/* The bend grows with the screen width, so the height does too and nothing gets cut off */}
    <div className="relative w-full" style={{ height: 'clamp(380px, 46vw, 1100px)' }}>
      <FlexCarousel
        items={CARDS}
        preset="liquid"
        bend={0.26}
        intro="rise"
        cardHeight={0.54}
        gap={12}
        radius={8}
        squeeze={0.2}
        focusOnClick
        autoplay
        interval={4}
        captions={false}
        captureWheel={false}
      />
    </div>
  </section>
);

export default CinematicReel;

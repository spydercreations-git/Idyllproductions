import React from 'react';

/**
 * Closing photo, right above the footer.
 * Wide screens: the text sits in the open sky, so its size follows the photo's width.
 * Phones: the sky is too narrow for it, so the text goes above a closer crop that keeps the UFO in view.
 */
const StreetUfo: React.FC = () => (
  <section className="relative z-10 bg-white">
    <h2 className="whitespace-nowrap pb-8 pt-4 text-center text-[6.3vw] leading-[1.12] text-black md:absolute md:left-[45.5%] md:top-[8%] md:-translate-x-1/2 md:p-0 md:text-[2.9vw]">
      Nobody noticed the UFO.
      <br />
      They were watching your video.
    </h2>
    <picture>
      <source media="(max-width: 767px)" srcSet="/street-ufo-phone.webp" width={1100} height={1100} />
      <img
        src="/street-ufo.webp"
        alt="People on a city street looking at their phones while a UFO floats above them"
        width={2400}
        height={1200}
        loading="lazy"
        decoding="async"
        className="block w-full h-auto"
      />
    </picture>
  </section>
);

export default StreetUfo;

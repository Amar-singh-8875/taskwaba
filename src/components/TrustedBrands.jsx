import React, { useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import indiraLogo from '../../src/assets/logos/4_indira_gas.svg';
import akashLogo from '../../src/assets/logos/akashlogo.svg';
import amberLogo from '../../src/assets/logos/amber.svg';
import cococolaLogo from '../../src/assets/logos/cococola.svg';
import extraLogo from '../../src/assets/logos/extra.svg';
import farmleyLogo from '../../src/assets/logos/farmley.svg';
import freshLogo from '../../src/assets/logos/fresh.svg';
import hondaLogo from '../../src/assets/logos/Honda_Logo.png';
import hyundaiLogo from '../../src/assets/logos/Hyundai_Motor.png';
import livspaceLogo from '../../src/assets/logos/livspace.svg';
import mahindraLogo from '../../src/assets/logos/mahindra.svg';
import natureLogo from '../../src/assets/logos/nature.svg';
import onediosLogo from '../../src/assets/logos/onedios.svg';
import vedantuLogo from '../../src/assets/logos/vedantu.svg';
import yamhaLogo from '../../src/assets/logos/yamha.svg';

const logos = [
  { src: indiraLogo, alt: "Indira Logo" },
  { src: akashLogo, alt: "Akash Logo" },
  { src: amberLogo, alt: "Amber Logo" },
  { src: cococolaLogo, alt: "Amber Logo" },
  { src: extraLogo, alt: "Amber Logo" },
  { src: farmleyLogo, alt: "Amber Logo" },
  { src: freshLogo, alt: "Amber Logo" },
  { src: hondaLogo, alt: "Amber Logo" },
  { src: hyundaiLogo, alt: "Amber Logo" },
  { src: livspaceLogo, alt: "Amber Logo" },
  { src: mahindraLogo, alt: "Amber Logo" },
  { src: natureLogo, alt: "Amber Logo" },
  { src: onediosLogo, alt: "Amber Logo" },
  { src: vedantuLogo, alt: "Amber Logo" },
  { src: yamhaLogo, alt: "Amber Logo" },
];

const TrustedBrands = () => {
  const autoplay = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: false })
  );

  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: "center", dragFree: true },
    [autoplay.current]
  );

  return (
    <section className="bg-[#EDF1ED] py-10 px-6">
      <div className="text-center mb-10">
        <h2 className="text-xl md:text-2xl font-extrabold tracking-[0.2em] text-[#0a1a14] uppercase">
          Trusted by the leading brands on the planet
        </h2>
      </div>

      {/* Carousel Container */}
      <div className="overflow-hidden max-w-7xl mx-auto" ref={emblaRef}>
        <div className="flex">
          {logos.concat(logos).map((logo, index) => (
            <div
              key={index}
              className="flex-[0_0_auto] w-36 md:w-48 flex justify-center items-center"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-18 md:h-25 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBrands;

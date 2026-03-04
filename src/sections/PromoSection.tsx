import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BundleCard } from '@/components/ui-custom/BundleCard';
import { bundles } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

export function PromoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bundleRef = useRef<HTMLDivElement>(null);

  const featuredBundle = bundles.find(b => b.id === 'paket-sembako-mingguan') || bundles[0];

  useEffect(() => {
    const section = sectionRef.current;
    const bundle = bundleRef.current;

    if (!section || !bundle) return;

    const ctx = gsap.context(() => {
      // Simple scroll-triggered animation (no pin)
      gsap.fromTo(bundle,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 40%',
            scrub: 0.4
          }
        }
      );

      // Exit animation on scroll out
      gsap.fromTo(bundle,
        { y: 0, opacity: 1 },
        {
          y: -50,
          opacity: 0.5,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'center center',
            end: 'bottom top',
            scrub: 0.4
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#F7F2E9] flex items-center justify-center z-40"
    >
      {/* Background Pattern */}
      <svg
        className="absolute left-[4vw] top-[22vh] w-[18vw] opacity-[0.15]"
        viewBox="0 0 200 200"
        fill="none"
      >
        {Array.from({ length: 10 }).map((_, row) =>
          Array.from({ length: 10 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={20 + col * 18}
              cy={20 + row * 18}
              r="3"
              fill="#2B2B2B"
            />
          ))
        )}
      </svg>

      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div ref={bundleRef}>
          <BundleCard bundle={featuredBundle} featured />
        </div>
      </div>
    </section>
  );
}

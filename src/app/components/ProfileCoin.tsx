'use client';

import Image from 'next/image';
import { useRef } from 'react';

export default function ProfileCoin() {
  const faceRef = useRef<HTMLSpanElement>(null);

  const spin = () => {
    const face = faceRef.current;
    if (!face || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    if (face.getAnimations().some((animation) => animation.playState === 'running')) {
      return;
    }

    face.animate(
      [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(720deg)' }],
      { duration: 2000, easing: 'ease-out' },
    );
  };

  return (
    <>
      <button type="button" aria-label="Spin profile coin" className="w-75 h-75 md:w-85 md:h-85 cursor-pointer rounded-full" onClick={spin}>
        <span className="profile-coin-float float pointer-events-none block h-full w-full">
          <span ref={faceRef} className="flex h-full w-full items-center justify-center overflow-hidden rounded-full shadow-lg border-0.01">
            <Image
              src="/check.png"
              alt="Profile Placeholder"
              width={400}
              height={400}
              priority
              className="w-110 h-110 md:w-150 md:h-150 object-cover"
            />
          </span>
        </span>
      </button>

      <style jsx>{`
        .profile-coin-float {
          perspective: 900px;
        }

        @media (prefers-reduced-motion: reduce) {
          .profile-coin-float {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}

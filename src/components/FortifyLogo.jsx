'use client';

import React from 'react';

export default function FortifyLogo({ className = '' }) {
  return (
    <div
      role="img"
      aria-label="Fortify Logo"
      className={`relative flex flex-col items-center justify-center select-none group w-full ${className}`}
    >
      {/* Premium CSS animations */}
      <style jsx>{`
        /* ── Gentle Floating ── */
        @keyframes logoFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-3px);
          }
        }

        /* ── Soft Glow Pulse ── */
        @keyframes logoGlowPulse {
          0%, 100% {
            filter: drop-shadow(0 0 8px rgba(0, 191, 255, 0.10))
                    drop-shadow(0 0 20px rgba(0, 191, 255, 0.04));
          }
          50% {
            filter: drop-shadow(0 0 18px rgba(0, 191, 255, 0.28))
                    drop-shadow(0 0 36px rgba(0, 191, 255, 0.08));
          }
        }

        /* ── Shine Sweep (2s sweep, 4s delay. Total cycle: 6s) ── */
        @keyframes shineSweep {
          0%   { left: -150%; }
          33.33% { left: 150%; }
          100% { left: 150%; }
        }

        .fortify-logo-wrapper {
          animation: logoFloat 6s ease-in-out infinite,
                     logoGlowPulse 4s ease-in-out infinite;
          transition: transform 300ms cubic-bezier(0.25, 0.8, 0.25, 1);
          will-change: transform, filter;
        }

        .group:hover .fortify-logo-wrapper {
          transform: scale(1.02);
        }

        /* Pure white mask-based logo shimmer */
        .fortify-logo-shine-wrapper {
          position: absolute;
          inset: 0;
          -webkit-mask-image: url('/Fortify-logo-transparent.png?v=3');
          mask-image: url('/Fortify-logo-transparent.png?v=3');
          -webkit-mask-size: contain;
          mask-size: contain;
          -webkit-mask-repeat: no-repeat;
          mask-repeat: no-repeat;
          -webkit-mask-position: center;
          mask-position: center;
          pointer-events: none;
          z-index: 2;
        }

        .fortify-logo-white-shimmer {
          position: absolute;
          top: 0;
          left: -150%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.3) 25%,
            rgba(255, 255, 255, 0.98) 50%,
            rgba(255, 255, 255, 0.3) 75%,
            rgba(255, 255, 255, 0) 100%
          );
          transform: skewX(-25deg);
          animation: shineSweep 6s cubic-bezier(0.25, 0.8, 0.25, 1) infinite;
          will-change: left;
        }
      `}</style>

      {/* Main Logo Container - Pushed up with mt-2 and sized to max-w-[310px] */}
      <div className="fortify-logo-wrapper relative flex flex-col items-center justify-center w-full max-w-[310px] mt-2">
        {/* Logo Image — transparent background PNG (tagline removed) */}
        <div className="relative overflow-hidden w-full">
          <img
            src="/Fortify-logo-transparent.png?v=3"
            alt="Fortify Logo"
            width={755}
            height={430}
            className="w-full h-auto"
            style={{ objectFit: 'contain' }}
          />
          {/* Shine sweep overlay masked to logo contours */}
          <div className="fortify-logo-shine-wrapper">
            <div className="fortify-logo-white-shimmer" />
          </div>
        </div>
      </div>
    </div>
  );
}

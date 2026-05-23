import { useEffect, useMemo, useRef, useState } from 'react';
import './ScrollTracingBeam.css';

const ScrollTracingBeam = () => {
  const pathRef = useRef(null);
  const [metrics, setMetrics] = useState({
    pathLength: 0,
    beamStart: 0,
    beamLength: 120,
  });

  const beamId = useMemo(
    () => `scroll-beam-${Math.random().toString(36).slice(2, 10)}`,
    [],
  );

  useEffect(() => {
    const path = pathRef.current;
    if (!path) {
      return undefined;
    }

    let frameId = 0;
    let lastScrollY = window.scrollY || window.pageYOffset || 0;
    let lastTime = performance.now();

    const updateBeam = (time = performance.now()) => {
      const nextScrollY = window.scrollY || window.pageYOffset || 0;
      const docHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(nextScrollY / docHeight, 0), 1);
      const pathLength = path.getTotalLength();
      const deltaScroll = Math.abs(nextScrollY - lastScrollY);
      const deltaTime = Math.max(time - lastTime, 16);
      const speed = Math.min(deltaScroll / deltaTime, 2.5);
      const beamLength = 90 + speed * 180;
      const headPosition = progress * pathLength;
      const beamStart = Math.max(headPosition - beamLength, 0);

      setMetrics({
        pathLength,
        beamStart,
        beamLength,
      });

      lastScrollY = nextScrollY;
      lastTime = time;
    };

    const handleScroll = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => updateBeam(performance.now()));
    };

    const handleResize = () => {
      updateBeam(performance.now());
    };

    updateBeam(performance.now());
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="scroll-tracing-beam" aria-hidden="true">
      <svg
        className="scroll-tracing-beam-svg"
        viewBox="0 0 72 1000"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={`${beamId}-gradient`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00c5cc" stopOpacity="0" />
            <stop offset="20%" stopColor="#00c5cc" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#3b82f6" stopOpacity="1" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.12" />
          </linearGradient>
          <filter id={`${beamId}-glow`} x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          ref={pathRef}
          className="scroll-tracing-beam-track"
          d="M34 8 L34 300 L16 336 L16 992"
          pathLength="1000"
        />
        <path
          className="scroll-tracing-beam-active"
          d="M34 8 L34 300 L16 336 L16 992"
          pathLength="1000"
          stroke={`url(#${beamId}-gradient)`}
          filter={`url(#${beamId}-glow)`}
          style={{
            strokeDasharray: `${metrics.beamLength} ${Math.max(metrics.pathLength - metrics.beamLength, 0)}`,
            strokeDashoffset: -metrics.beamStart,
          }}
        />
      </svg>
    </div>
  );
};

export default ScrollTracingBeam;

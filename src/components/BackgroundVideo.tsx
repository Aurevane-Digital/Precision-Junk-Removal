import { useEffect, useRef, useState } from 'react';

interface BackgroundVideoProps {
  desktopSrc?: string;
  mobileSrc?: string;
  poster?: string;
  className?: string;
  pauseWhenOffscreen?: boolean;
  preload?: 'auto' | 'metadata' | 'none';
}

export function BackgroundVideo({
  desktopSrc = '/assets/hero-bg.mp4',
  mobileSrc = '/assets/hero-bg-mobile.mp4',
  poster = '/assets/hero-bg-poster.jpg',
  className = 'w-full h-full object-cover object-center',
  pauseWhenOffscreen = true,
  preload = 'auto',
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches) {
      return mobileSrc;
    }
    return desktopSrc;
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    video.defaultMuted = true;
    video.muted = true;

    const tryPlay = () => {
      if (video.paused) {
        video.play().catch(() => {
          // Autoplay may be blocked in restricted contexts; poster stays visible
        });
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        video.pause();
      } else {
        tryPlay();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    if (!pauseWhenOffscreen || typeof IntersectionObserver === 'undefined') {
      tryPlay();
      return () => document.removeEventListener('visibilitychange', handleVisibility);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) {
          tryPlay();
        } else {
          video.pause();
        }
      },
      { rootMargin: '40px 0px' }
    );

    observer.observe(video);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      observer.disconnect();
    };
  }, [pauseWhenOffscreen]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload={preload}
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      className={`${className} transform-gpu [contain:layout_paint_style]`}
    />
  );
}

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { StickyConsultation } from './Layout';
import { TitleLines } from './SectionIntro';

const videos = import.meta.glob('../assets/videos/*.mp4', { eager: true, import: 'default' }) as Record<string, string>;
const posters = import.meta.glob('../assets/videos/*-poster.webp', { eager: true, import: 'default' }) as Record<string, string>;

/**
 * Background hero video. Uses src/assets/videos/<name>.mp4 when a page has its own video,
 * otherwise the shared src/assets/videos/default.mp4. To give a page its own video, add <name>.mp4.
 */
export function HeroVideo({ name }: { name: string }) {
  const own = videos[`../assets/videos/${name}.mp4`];
  const src = own ?? videos['../assets/videos/default.mp4'];
  if (!src) throw new Error('Missing hero video: add src/assets/videos/default.mp4');
  // First-frame poster paints immediately (it's the mobile LCP) while the video loads.
  const poster = posters[`../assets/videos/${own ? name : 'default'}-poster.webp`];
  // Start playback in the browser (the HTML is prerendered, where the motion preference is unknown).
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) ref.current?.play().catch(() => {});
  }, [src]);
  return (
    <video
      ref={ref}
      className="hero-video"
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
    />
  );
}

type Props = {
  /** Hero video name, e.g. 'home' → src/assets/videos/home.mp4 */
  video: string;
  eyebrow: string;
  /** Optional right-aligned marker (e.g. "Illustrative concept") */
  marker?: ReactNode;
  title: string | string[];
  text?: ReactNode;
  actions?: ReactNode;
  /** Desktop height in px (760 or 700 in the design) */
  height?: number;
  copyWidth?: number;
  paddingTop?: number;
  paddingBottom?: number;
  /** Gradient stops: [from, via, to, viaPosition%] */
  overlay?: [number, number, number, number];
  titleClassName?: string;
  children?: ReactNode;
};

export function Hero({
  video,
  eyebrow,
  marker,
  title,
  text,
  actions,
  height = 760,
  copyWidth = 770,
  paddingTop = 72,
  paddingBottom = 62,
  overlay = [0.78, 0.32, 0.14, 62],
  titleClassName = 'display',
  children,
}: Props) {
  const style = {
    '--hero-h': `${height}px`,
    '--hero-copy-w': `${copyWidth}px`,
    '--hero-pt': `${paddingTop}px`,
    '--hero-pb': `${paddingBottom}px`,
    '--ov-from': overlay[0],
    '--ov-via': overlay[1],
    '--ov-to': overlay[2],
    '--ov-via-at': `${overlay[3]}%`,
  } as CSSProperties;

  return (
    <>
    <section className="hero" style={style}>
      <div className="hero__bg">
        <HeroVideo name={video} />
      </div>
      <div className="hero__overlay" aria-hidden="true" />
      <div className="hero__marker">
        <p className="eyebrow">{eyebrow}</p>
        {marker}
      </div>
      <div className="hero__copy">
        <h1 className={`hero__title ${titleClassName}`}>
          <TitleLines title={title} />
        </h1>
        {text && <p className="hero__text">{text}</p>}
        {children}
        {actions}
      </div>
    </section>
    <StickyConsultation />
    </>
  );
}

export function ScrollIndicator({ label }: { label: string }) {
  return (
    <div className="scroll-indicator" aria-hidden="true">
      <span className="scroll-indicator__rule" />
      <span className="scroll-indicator__label">{label}</span>
    </div>
  );
}

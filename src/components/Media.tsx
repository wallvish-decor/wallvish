import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type MediaProps = {
  src: string;
  alt: string;
  /** Desktop height in px */
  height?: number;
  /** Mobile height in px */
  mobileHeight?: number;
  width?: number;
  rounded?: boolean;
  /** Overlay content (labels) laid out top → bottom */
  children?: ReactNode;
  padding?: number;
  className?: string;
  style?: CSSProperties;
};

/** Cover-fit image block with optional overlaid label(s). */
export function Media({
  src,
  alt,
  height,
  mobileHeight,
  width,
  rounded = false,
  children,
  padding = 14,
  className = '',
  style,
}: MediaProps) {
  const css = {
    '--h': height ? `${height}px` : undefined,
    '--h-m': mobileHeight ? `${mobileHeight}px` : height ? `${Math.round(height * 0.62)}px` : undefined,
    '--w': width ? `${width}px` : undefined,
    padding: children ? padding : undefined,
    ...style,
  } as CSSProperties;
  return (
    <div className={`media media-box ${rounded ? 'media--rounded' : ''} ${className}`} style={css}>
      <img className="media__img" src={src} alt={alt} loading="lazy" />
      {children}
    </div>
  );
}

type CardProps = {
  image: string;
  imageAlt: string;
  imageHeight: number;
  mobileImageHeight?: number;
  title: string;
  text?: string;
  linkLabel?: string;
  to?: string;
  label?: ReactNode;
  rounded?: boolean;
  gap?: number;
  titleSize?: number;
};

/** Image + serif title + caption + "Explore ↗" link, used across solution pages. */
export function ImageCard({
  image,
  imageAlt,
  imageHeight,
  mobileImageHeight,
  title,
  text,
  linkLabel,
  to,
  label,
  rounded,
  gap,
  titleSize,
}: CardProps) {
  const inner = (
    <>
      <Media src={image} alt={imageAlt} height={imageHeight} mobileHeight={mobileImageHeight} rounded={rounded}>
        {label}
      </Media>
      <h3 className="card__title" style={titleSize ? { fontSize: titleSize } : undefined}>
        {title}
      </h3>
      {text && <p className="card__text">{text}</p>}
      {linkLabel && <span className="text-link">{linkLabel}</span>}
    </>
  );
  const style = gap ? { gap } : undefined;
  return to ? (
    <Link to={to} className="card" style={style}>
      {inner}
    </Link>
  ) : (
    <article className="card" style={style}>
      {inner}
    </article>
  );
}

export default function Video({ src }) {
  return (
    <video preload="none" autoPlay muted playsInline loop>
      <source src={`${src}`} type="video/mp4" />
    </video>
  );
}

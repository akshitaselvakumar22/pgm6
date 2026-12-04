export default function HeroArtwork() {
  return (
    <div className="hero-artwork relative mx-auto h-full w-fit">
      <div aria-hidden="true" className="hero-artwork__pool" />
      <img
        src={`${import.meta.env.BASE_URL}assets/Akshita-character.png`}
        alt="Akshita Selvakumar"
        className="hero-artwork__media relative z-10 block h-full w-auto max-w-none scale-[1.12] origin-bottom select-none object-contain"
      />
    </div>
  );
}

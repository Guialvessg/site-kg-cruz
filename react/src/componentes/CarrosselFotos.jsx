// Fotos que se alternam. A animação é feita só pelo CSS (paginaHeroFade).
export default function CarrosselFotos({ fotos }) {
  return (
    <div className="pagina-hero-slideshow">
      {fotos.map((foto) => (
        <img key={foto} src={foto} alt="" />
      ))}
    </div>
  );
}

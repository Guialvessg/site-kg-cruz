// Marca d'água decorativa.
// posicao pode ser: "topo-esquerda", "base-direita" ou "rodape".
export default function MarcaDagua({ posicao }) {
  return (
    <img
      className={`marca-dagua marca-dagua--${posicao}`}
      src="/images/marca-dagua.png"
      alt=""
    />
  );
}

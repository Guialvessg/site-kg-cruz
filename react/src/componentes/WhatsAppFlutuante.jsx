import { empresa } from '../dados/empresa.js';

// Botão redondo que fica fixo no canto da tela.
export default function WhatsAppFlutuante() {
  return (
    <a
      href={empresa.whatsappLink}
      className="whatsapp-float"
      target="_blank"
      aria-label="Falar no WhatsApp"
    >
      <img src="/images/whatsapp.png" alt="WhatsApp" />
      <span>Fale conosco</span>
    </a>
  );
}

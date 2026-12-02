// Formulário "Solicite uma proposta personalizada".
// Ao enviar, monta uma mensagem com os dados e abre o WhatsApp da empresa com o
// texto já escrito. Nada é guardado: os dados só existem no navegador do visitante.
// Usado nas páginas Início, Serviços e Contato.
import { linkWhatsapp } from '../dados/empresa.js';
import { opcoesFaturamento, opcoesFuncionarios, opcoesServico } from '../dados/formulario.js';
import SecaoAnimada from './SecaoAnimada.jsx';

// Campos de uma linha: (nome do campo no HTML, rótulo que aparece na mensagem).
const CAMPOS = [
  ['nome', 'Nome'],
  ['celular', 'Celular'],
  ['email', 'E-mail'],
  ['empresa', 'Empresa'],
  ['cnpj', 'CNPJ'],
  ['servico', 'Serviço de interesse'],
  ['segmento', 'Segmento da empresa'],
  ['funcionarios', 'Funcionários'],
  ['faturamento', 'Faturamento mensal'],
];

// Tira espaços das pontas, junta quebras de linha em espaço e corta o excesso.
function limpar(valor, limite) {
  return String(valor ?? '').trim().split(/\s+/).join(' ').slice(0, limite);
}

function montarMensagem(dados) {
  const linhas = [
    'Olá! Vim pelo site da KG Cruz Assessoria Contábil e gostaria de solicitar uma *proposta personalizada*.',
    '',
  ];

  CAMPOS.forEach(([campo, rotulo]) => {
    const valor = limpar(dados.get(campo), 120);
    if (valor) linhas.push(`*${rotulo}:* ${valor}`);
  });

  const necessidades = limpar(dados.get('necessidades'), 600);
  if (necessidades) linhas.push('', `*Necessidades:* ${necessidades}`);

  return linhas.join('\n');
}

export default function FormularioProposta() {
  function enviar(evento) {
    // Impede o envio normal do formulário (que recarregaria a página).
    evento.preventDefault();

    const dados = new FormData(evento.currentTarget);
    window.open(linkWhatsapp(montarMensagem(dados)), '_blank', 'noopener');
  }

  return (
    <SecaoAnimada className="proposta" id="proposta">
      <div className="proposta-texto">
        <h2>
          Solicite uma
          <br />
          <strong>proposta personalizada</strong>
        </h2>

        <p>
          Preencha o formulário e seus dados chegam organizados direto no WhatsApp da KG Cruz,
          para agilizarmos o seu atendimento.
        </p>

        <p>
          Prefere conversar agora?{' '}
          <a href={linkWhatsapp()} target="_blank">
            Chamar no WhatsApp
          </a>
        </p>
      </div>

      <form className="proposta-form" onSubmit={enviar}>
        <div className="campo">
          <label htmlFor="nome">Nome*</label>
          <input id="nome" name="nome" type="text" required maxLength={120} autoComplete="name" />
        </div>

        <div className="campo">
          <label htmlFor="celular">Celular (com DDD)*</label>
          <input
            id="celular"
            name="celular"
            type="tel"
            required
            minLength={10}
            maxLength={20}
            autoComplete="tel"
            inputMode="tel"
            placeholder="(11) 90000-0000"
          />
        </div>

        <div className="campo">
          <label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" maxLength={120} autoComplete="email" />
        </div>

        <div className="campo">
          <label htmlFor="empresa">Empresa</label>
          <input id="empresa" name="empresa" type="text" maxLength={120} autoComplete="organization" />
        </div>

        <div className="campo">
          <label htmlFor="cnpj">CNPJ</label>
          <input id="cnpj" name="cnpj" type="text" maxLength={20} inputMode="numeric" />
        </div>

        <div className="campo">
          <label htmlFor="servico">Serviço de interesse*</label>
          <select id="servico" name="servico" required defaultValue="">
            <option value="" disabled>
              Selecione
            </option>
            {opcoesServico.map((opcao) => (
              <option key={opcao}>{opcao}</option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label htmlFor="segmento">Segmento da empresa</label>
          <input
            id="segmento"
            name="segmento"
            type="text"
            maxLength={120}
            placeholder="Ex.: comércio, tecnologia, saúde"
          />
        </div>

        <div className="campo">
          <label htmlFor="funcionarios">Quantos funcionários?</label>
          <select id="funcionarios" name="funcionarios" defaultValue="">
            <option value="" disabled>
              Selecione
            </option>
            {opcoesFuncionarios.map((opcao) => (
              <option key={opcao}>{opcao}</option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label htmlFor="faturamento">Faturamento mensal aproximado</label>
          <select id="faturamento" name="faturamento" defaultValue="">
            <option value="" disabled>
              Selecione
            </option>
            {opcoesFaturamento.map((opcao) => (
              <option key={opcao}>{opcao}</option>
            ))}
          </select>
        </div>

        <div className="campo campo-largo">
          <label htmlFor="necessidades">Fale sobre as suas necessidades</label>
          <textarea id="necessidades" name="necessidades" rows={3} maxLength={600}></textarea>
        </div>

        <label className="campo-aceite campo-largo">
          <input type="checkbox" name="aceite" required />
          <span>Concordo em ser contatado(a) pela KG Cruz pelo WhatsApp sobre esta solicitação.*</span>
        </label>

        <button className="botao-enviar campo-largo" type="submit">
          Enviar para o WhatsApp →
        </button>
      </form>
    </SecaoAnimada>
  );
}

import os
from urllib.parse import quote

from flask import Flask, redirect, render_template, request

app = Flask(__name__)

# Número do WhatsApp da empresa (com 55 do Brasil + DDD) e a mensagem padrão.
NUMERO_WHATSAPP = "5511952958968"
MENSAGEM_PADRAO = "Olá! Vim pelo site da KG Cruz Assessoria Contábil e gostaria de mais informações."


def link_whatsapp(mensagem=MENSAGEM_PADRAO):
    # "quote" transforma o texto em formato seguro para endereço de internet
    # (espaço vira %20, quebra de linha vira %0A etc.). O WhatsApp lê esse texto
    # e já deixa a mensagem escrita na conversa.
    return f"https://wa.me/{NUMERO_WHATSAPP}?text={quote(mensagem)}"


# "Context processor" (processador de contexto): uma função que entrega variáveis
# e funções prontas para TODOS os templates. Aqui entregamos:
#   - "versao_css": a data em que o style.css foi modificado pela última vez, em
#     segundos. Os templates colocam esse número no endereço do CSS
#     (style.css?v=NÚMERO), assim o navegador baixa o arquivo de novo quando ele
#     muda, em vez de usar uma cópia antiga guardada em cache.
#   - "link_whatsapp": a função acima, para os templates montarem os links.
@app.context_processor
def entregar_para_os_templates():
    caminho = os.path.join(app.static_folder, "css", "style.css")
    return {
        "versao_css": int(os.path.getmtime(caminho)),
        "link_whatsapp": link_whatsapp,
    }


@app.route("/")
def inicio():
    return render_template("index.html")

@app.route("/servicos")
def servicos():
    return render_template("servicos.html")

@app.route("/sobre")
def sobre():
    return render_template("sobre.html")

@app.route("/contato")
def contato():
    return render_template("contato.html")


# Campos do formulário "Solicite uma proposta personalizada":
# (nome do campo no HTML, rótulo que aparece na mensagem do WhatsApp)
CAMPOS_DA_PROPOSTA = [
    ("nome", "Nome"),
    ("celular", "Celular"),
    ("email", "E-mail"),
    ("empresa", "Empresa"),
    ("cnpj", "CNPJ"),
    ("servico", "Serviço de interesse"),
    ("segmento", "Segmento da empresa"),
    ("funcionarios", "Funcionários"),
    ("faturamento", "Faturamento mensal"),
]


# "methods=['POST']": esta rota só recebe formulários enviados (POST), não visitas.
# Ela NÃO guarda nada: só lê os dados, monta a mensagem e manda o visitante
# para o WhatsApp da empresa com o texto pronto.
@app.route("/proposta", methods=["POST"])
def proposta():
    def limpo(campo, limite):
        # Pega o campo, tira espaços das pontas, troca quebras de linha por espaço
        # e corta o texto se for grande demais.
        texto = request.form.get(campo, "").strip()
        return " ".join(texto.split())[:limite]

    # Nome e celular são obrigatórios. Se faltarem, volta para o formulário.
    if not limpo("nome", 120) or not limpo("celular", 30):
        return redirect("/contato#proposta")

    linhas = [
        "Olá! Vim pelo site da KG Cruz Assessoria Contábil e gostaria de solicitar uma *proposta personalizada*.",
        "",
    ]
    for campo, rotulo in CAMPOS_DA_PROPOSTA:
        valor = limpo(campo, 120)
        if valor:
            linhas.append(f"*{rotulo}:* {valor}")

    necessidades = limpo("necessidades", 600)
    if necessidades:
        linhas += ["", f"*Necessidades:* {necessidades}"]

    return redirect(link_whatsapp("\n".join(linhas)))


if __name__ == "__main__":
    app.run(debug=True)

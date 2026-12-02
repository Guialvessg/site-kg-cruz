import os

from flask import Flask, render_template

app = Flask(__name__)


# "Context processor" (processador de contexto): uma função que entrega variáveis
# prontas para TODOS os templates. Aqui entregamos "versao_css": a data em que o
# style.css foi modificado pela última vez, em segundos (um número que muda sozinho
# a cada alteração do arquivo). Os templates colocam esse número no endereço do CSS
# (style.css?v=NÚMERO), assim o navegador baixa o arquivo de novo quando ele muda,
# em vez de usar uma cópia antiga guardada em cache.
@app.context_processor
def entregar_versao_css():
    caminho = os.path.join(app.static_folder, "css", "style.css")
    return {"versao_css": int(os.path.getmtime(caminho))}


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

if __name__ == "__main__":
    app.run(debug=True)
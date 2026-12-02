# Site KG Cruz — versão React

Mesma aparência do site Flask. O CSS, as fotos e os vídeos continuam na pasta
`../static/`, compartilhados pelas duas versões. **Mudar o `style.css` muda as duas.**

## Como rodar

Abra um terminal novo (PowerShell) e entre nesta pasta:

```powershell
cd "E:\Projetos (teste)\SITE - KG CRUZ\react"
```

Só na primeira vez em um computador novo (baixa os pacotes):

```powershell
npm.cmd install
```

Liga o site em modo de desenvolvimento. Depois, abra http://localhost:5173.
Para desligar, aperte Ctrl+C.

```powershell
npm.cmd run dev
```

Gera a versão final, na pasta `dist/`:

```powershell
npm.cmd run build
```

## Onde mexer

| Quero... | Arquivo |
|---|---|
| Mudar telefone, e-mail ou menu | `src/dados/empresa.js` |
| Incluir ou editar um serviço | `src/dados/servicos.js` |
| Editar segmentos de atuação (rascunho!), destaques, missão ou valores | `src/dados/listas.js` |
| Trocar a foto de um cartão (Início) | arquivo em `../static/images/cartoes/` + o nome em `listas.js` ou `servicos.js` |
| Trocar vídeos ou fotos | `src/dados/midias.js` |
| Editar os demais textos de uma página | `src/paginas/` |
| Mudar cores, fontes ou espaçamentos | `../static/css/style.css` |

## Como criar uma página nova

1. Crie `src/paginas/NomeDaPagina.jsx` (use `Contato.jsx` como modelo).
2. Em `src/App.jsx`, importe o arquivo e adicione uma linha `<Route>`.
3. Em `src/dados/empresa.js`, adicione o link na lista `menu`.

## Antes de publicar no lugar do site Flask

Esta versão ainda **não** está no ar. Para publicá-la, é preciso rodar o build e
configurar o servidor para entregar o `index.html` da pasta `dist/` em todos os
endereços (`/servicos`, `/sobre`...). Sem isso, abrir um desses links direto
daria "página não encontrada".

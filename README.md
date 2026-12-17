<div align="center">

# Vitrine QR

**Transforme links de produtos em QR Codes pelo terminal.**

[![Node.js 20 ou superior](https://img.shields.io/badge/Node.js-20%2B-20754A?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
![JavaScript com ES Modules](https://img.shields.io/badge/JavaScript-ES%20Modules-252735?style=flat-square&logo=javascript)
![Formatos de saída](https://img.shields.io/badge/Exportação-PNG%20%7C%20SVG-6335B8?style=flat-square)

[**▶ Ver demonstração em vídeo (MP4)**](./video/vitrine-qr-demo.mp4) · [Início rápido](#início-rápido) · [Personalização](#personalização) · [Testes](#testes)

</div>

## Da etiqueta à página do produto

Uma loja pode imprimir um QR Code na etiqueta de um tênis para levar o cliente à página do modelo na cor e no tamanho escolhidos. Se a loja identifica essas opções pelo endereço, o Vitrine QR preserva os parâmetros do link, como `?cor=azul&tamanho=40`.

A geração acontece localmente com Node.js. Depois de instalar as dependências, você pode criar as imagens sem conexão com a internet. O código é estático e aponta diretamente para a URL informada.

## Início rápido

Com [Node.js](https://nodejs.org/) 20 ou superior e npm instalados, abra o PowerShell na pasta que contém o arquivo `package.json`.

```powershell
npm.cmd ci
npm.cmd start
```

No Linux ou macOS, use `npm` no lugar de `npm.cmd`.

### Modo interativo

Responda às perguntas no terminal. Pressione **Enter** para aceitar o valor entre colchetes.

```text
VITRINE QR  /  Gerador de QR Codes para produtos

Link do produto > https://example.com/produtos/tenis?cor=azul&tamanho=40
Nome do produto [produto] > Tênis Azul
preto / azul / verde / roxo [preto] > azul
png / svg [png] > png
```

O programa exibe o caminho da imagem salva e, se houver espaço no terminal, uma prévia monocromática. Digite **s** para gerar outro código na mesma sessão.

### Modo direto

Para repetir o exemplo em um único comando, use os argumentos na ordem **link, nome, cor e formato**. Mantenha as aspas para que o PowerShell preserve os espaços e o caractere `&`.

```powershell
npm.cmd start -- "https://example.com/produtos/tenis?cor=azul&tamanho=40" "Tênis Azul" azul png
```

Na primeira execução, o arquivo será salvo em `saida/qr-tenis-azul.png`. Para abri-lo no Windows, execute

```powershell
Invoke-Item .\saida\qr-tenis-azul.png
```

## Personalização

| Argumento | Valores aceitos | Padrão |
| --- | --- | --- |
| Link | Endereço completo com `https://` ou `http://`, sem espaços ou credenciais | Obrigatório |
| Nome | Texto usado para nomear o arquivo | `produto` |
| Cor | `preto`, `azul`, `verde` ou `roxo` | `preto` |
| Formato | `png` ou `svg` | `png` |

Escolha **PNG** para compartilhar uma imagem de 1024 × 1024 pixels em canais digitais. Para redimensionar o código em etiquetas, catálogos e cartazes, escolha **SVG**.

```powershell
npm.cmd start -- "https://example.com/produtos/camiseta" "Camiseta Básica" roxo svg
```

### Arquivos gerados

O Vitrine QR cria a pasta `saida/` automaticamente. Ele remove acentos do nome e acrescenta um número quando já existe um arquivo com o mesmo nome.

| Produto | Arquivo criado |
| --- | --- |
| Tênis Azul | `saida/qr-tenis-azul.png` |
| Tênis Azul, segunda geração em PNG | `saida/qr-tenis-azul-2.png` |
| Camiseta Básica | `saida/qr-camiseta-basica.svg` |

> [!TIP]
> Substitua os links de exemplo pelos endereços reais da loja. O programa valida a sintaxe da URL sem consultar a página. Antes de imprimir, escaneie o código no tamanho final e confira se a loja abre a variação correta do produto.

## Testes

```powershell
npm.cmd test
```

A suíte usa o executor de testes nativo do Node.js. Em quatro dos sete testes, o programa gera um PNG, o `pngjs` extrai os pixels e o `jsQR` lê o código. O teste compara o endereço recuperado com o original, incluindo parâmetros e fragmento.

Os outros três testes verificam a rejeição de links e opções inválidas, a cor do SVG, a normalização de nomes e a preservação de arquivos existentes.

## Organização do código

| Arquivo | Responsabilidade |
| --- | --- |
| [`src/cli.js`](./src/cli.js) | Recebe argumentos, conduz o modo interativo e exibe a prévia. |
| [`src/gerador.js`](./src/gerador.js) | Valida o link, configura a biblioteca [qrcode](https://www.npmjs.com/package/qrcode) e grava a imagem. |
| [`test/gerador.test.js`](./test/gerador.test.js) | Verifica a leitura dos PNGs, a saída SVG e o tratamento de entradas inválidas. |

---

Autoria · [@gabrielaalvesx](https://github.com/gabrielaalvesx)

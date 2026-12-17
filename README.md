<div align="center">

# 🛍️ Vitrine QR

### Gerador de QR Codes para E-commerces

Transformando links de produtos em experiências de compra mais acessíveis.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![NPM](https://img.shields.io/badge/NPM-CB3837?style=for-the-badge&logo=npm&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

![Status](https://img.shields.io/badge/Status-Concluído-2ea44f?style=flat-square)
![Version](https://img.shields.io/badge/Version-1.0.0-8957e5?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-7%20Passed-success?style=flat-square)
![Node](https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square)
![CLI](https://img.shields.io/badge/Application-CLI-007ACC?style=flat-square)

[Sobre](#-sobre-o-projeto) •
[Demonstração](#-demonstração) •
[Funcionalidades](#-funcionalidades) •
[Tecnologias](#-tecnologias) •
[Instalação](#-instalação) •
[Testes](#-testes-automatizados)

</div>

---

## 💡 Sobre o projeto

O **Vitrine QR** é uma aplicação desenvolvida em Node.js que permite gerar QR Codes personalizados para produtos de lojas virtuais diretamente pelo terminal.

A solução aproxima o comércio físico do digital, permitindo que clientes acessem páginas de produtos por meio da câmera de um smartphone.

O projeto foi desenvolvido durante a Formação Node.js da [Digital Innovation One (DIO)](https://www.dio.me/), aplicando conceitos de desenvolvimento backend, modularização, automação e testes de software.

### 🎯 Objetivos

- Facilitar a criação de QR Codes para produtos.
- Automatizar a geração de imagens.
- Explorar o desenvolvimento de aplicações CLI.
- Aplicar boas práticas de organização de código.
- Garantir a confiabilidade da geração com testes automatizados.

---

## 🎬 Demonstração

Confira o funcionamento da aplicação, desde a inserção do link até a geração do QR Code.



https://github.com/user-attachments/assets/664d3e52-ae75-466d-bfa5-d82dc860f8a4



---

## ⚡ Funcionalidades

| Funcionalidade | Status |
|---|:---:|
| Geração de QR Codes pelo terminal | ✅ |
| Validação de URLs | ✅ |
| Personalização de cores | ✅ |
| Exportação em PNG | ✅ |
| Exportação em SVG | ✅ |
| Pré-visualização no terminal | ✅ |
| Geração de múltiplos QR Codes | ✅ |
| Criação automática de diretórios | ✅ |
| Proteção contra sobrescrita | ✅ |
| Normalização de nomes de arquivos | ✅ |
| Testes automatizados | ✅ |
| Funcionamento offline após instalação | ✅ |

---

## 🛠️ Tecnologias

<div align="center">

<img src="https://skillicons.dev/icons?i=nodejs,js,npm,git,github,vscode&theme=dark" alt="Tecnologias utilizadas" />

</div>

<br>

| Tecnologia | Aplicação |
|---|---|
| **Node.js** | Ambiente de execução |
| **JavaScript** | Lógica da aplicação |
| **ES Modules** | Modularização do código |
| **NPM** | Gerenciamento de dependências |
| **QRCode** | Geração dos QR Codes |
| **Readline** | Interação pelo terminal |
| **File System** | Manipulação de arquivos |
| **Node Test Runner** | Execução dos testes |
| **jsQR** | Decodificação dos QR Codes |
| **PNGJS** | Processamento de imagens PNG |
| **Git e GitHub** | Versionamento do projeto |

---

## 🧠 Arquitetura da aplicação

A aplicação utiliza uma estrutura modular, separando a interação com o usuário da lógica de geração e armazenamento dos arquivos.

```mermaid
flowchart TD
    A[Usuário] --> B[Terminal CLI]
    B --> C[Entrada de dados]
    C --> D{URL válida?}
    D -->|Não| E[Mensagem de erro]
    E --> C
    D -->|Sim| F[Personalização]
    F --> G[Gerador de QR Code]
    G --> H{Formato}
    H -->|PNG| I[Imagem PNG]
    H -->|SVG| J[Imagem SVG]
    I --> K[Armazenamento local]
    J --> K
    K --> L[Pré-visualização]
    L --> M{Gerar outro?}
    M -->|Sim| C
    M -->|Não| N[Finalizar]

    style A fill:#8257e5,color:#fff
    style B fill:#2563eb,color:#fff
    style G fill:#8257e5,color:#fff
    style K fill:#059669,color:#fff
    style N fill:#059669,color:#fff
```

---

## 📂 Estrutura do projeto

```text
Gerador-de-QR-Codes-para-E-commerces/
│
├── src/
│   ├── cli.js
│   └── gerador.js
│
├── test/
│   └── gerador.test.js
│
├── video/
│   └── vitrine-qr-demo.mp4
│
├── saida/
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

| Arquivo | Responsabilidade |
|---|---|
| `cli.js` | Interface de linha de comando |
| `gerador.js` | Validação, geração e armazenamento |
| `gerador.test.js` | Testes automatizados |
| `package.json` | Scripts e dependências |
| `saida/` | Diretório criado durante a execução |
| `video/` | Demonstração do projeto |

---

## 🚀 Instalação

### Pré-requisitos

- Node.js 20 ou superior
- NPM
- Git

### 1. Clone o repositório

```bash
git clone https://github.com/gabrielaalvesx/Gerador-de-QR-Codes-para-E-commerces.git
```

### 2. Acesse o diretório

```bash
cd Gerador-de-QR-Codes-para-E-commerces
```

### 3. Instale as dependências

```bash
npm ci
```

### 4. Execute a aplicação

```bash
npm start
```

---

## 💻 Como utilizar

### Modo interativo

Após iniciar a aplicação, informe os dados solicitados pelo terminal.

```text
VITRINE QR / Gerador de QR Codes para produtos

Link do produto > https://www.amazon.com.br

Nome do produto [produto] > Amazon

preto / azul / verde / roxo [preto] > roxo

png / svg [png] > png

Salvo em .../saida/qr-amazon.png

Gerar outro? [s/N] > n
```

### Modo direto

Também é possível gerar QR Codes utilizando argumentos na linha de comando.

```bash
npm start -- "https://www.amazon.com.br" "Amazon" roxo png
```

```bash
npm start -- "https://www.mercadolivre.com.br" "Mercado Livre" azul svg
```

```bash
npm start -- "https://www.shopee.com.br" "Shopee" preto png
```

---

## 🎨 Personalização

### Cores disponíveis

| Cor | Código hexadecimal | Parâmetro |
|---|---|---|
| ⚫ Preto | `#111111` | `preto` |
| 🔵 Azul | `#143C84` | `azul` |
| 🟢 Verde | `#005645` | `verde` |
| 🟣 Roxo | `#552484` | `roxo` |

### Formatos disponíveis

| Formato | Características | Aplicação |
|---|---|---|
| PNG | 1024 × 1024 pixels | Redes sociais e divulgação digital |
| SVG | Imagem vetorial escalável | Impressões, etiquetas e embalagens |

### Parâmetros

| Parâmetro | Obrigatório | Padrão |
|---|:---:|---|
| URL | Sim | — |
| Nome do produto | Não | produto |
| Cor | Não | preto |
| Formato | Não | png |

---

## 📦 Gerenciamento de arquivos

A aplicação organiza automaticamente os QR Codes gerados.

```text
saida/
├── qr-amazon.png
├── qr-amazon-2.png
├── qr-mercado-livre.svg
└── qr-shopee.png
```

Quando um arquivo com o mesmo nome já existe, o sistema adiciona uma numeração sequencial, preservando os arquivos anteriores.

> [!IMPORTANT]
> O QR Code aponta diretamente para o endereço informado. A aplicação valida a estrutura da URL, mas não verifica a disponibilidade da página de destino.

---

## 🧪 Testes automatizados

O projeto utiliza o módulo nativo de testes do Node.js em conjunto com as bibliotecas `jsQR` e `pngjs`.

Os testes de leitura verificam se o conteúdo recuperado da imagem corresponde ao endereço informado originalmente.

### Executar testes

```bash
npm test
```

### Resultados da execução

| Cenário | Resultado |
|---|:---:|
| Rejeição de URLs inválidas e credenciais | ✅ |
| Leitura do QR Code preto | ✅ |
| Leitura do QR Code azul | ✅ |
| Leitura do QR Code verde | ✅ |
| Leitura do QR Code roxo | ✅ |
| Verificação de SVG e preservação de arquivos | ✅ |
| Rejeição de cores e formatos inválidos | ✅ |

<div align="center">

![Tests](https://img.shields.io/badge/Testes-7-2563eb?style=for-the-badge)
![Passed](https://img.shields.io/badge/Aprovados-7-16a34a?style=for-the-badge)
![Failed](https://img.shields.io/badge/Falhas-0-dc2626?style=for-the-badge)
![Success](https://img.shields.io/badge/Aprovação-100%25-8257e5?style=for-the-badge)

</div>

---

## 🔐 Validação e confiabilidade

- Aceitação de URLs HTTP e HTTPS.
- Rejeição de protocolos inválidos.
- Bloqueio de URLs com credenciais incorporadas.
- Validação das opções de personalização.
- Normalização dos nomes de arquivos.
- Prevenção de sobrescrita acidental.
- Tratamento de erros durante a execução.
- Processamento local dos dados.

---

## 🛒 Aplicações comerciais

| Segmento | Possibilidade de utilização |
|---|---|
| E-commerce | Acesso direto às páginas de produtos |
| Varejo | Etiquetas inteligentes |
| Marketing | Campanhas promocionais |
| Restaurantes | Cardápios digitais |
| Eventos | Divulgação de informações |
| Logística | Identificação de mercadorias |
| Catálogos | Integração entre materiais físicos e digitais |

---

## 📚 Conhecimentos desenvolvidos

Durante o desenvolvimento deste projeto, foram trabalhados os seguintes conceitos:

- JavaScript moderno (ES6+)
- Desenvolvimento backend com Node.js
- Programação assíncrona com Async/Await
- Modularização com ES Modules
- Manipulação de arquivos com File System
- Interfaces de linha de comando (CLI)
- Gerenciamento de dependências com NPM
- Tratamento de exceções
- Expressões regulares
- Validação de dados
- Testes automatizados
- Versionamento com Git e GitHub
- Documentação técnica

---

## 🔮 Evoluções futuras

- [x] Geração de QR Codes personalizados
- [x] Exportação em PNG e SVG
- [x] Personalização de cores
- [x] Testes automatizados
- [ ] Desenvolvimento de API REST
- [ ] Interface web responsiva
- [ ] Personalização com logotipos
- [ ] Geração em lote por arquivos CSV
- [ ] Histórico de QR Codes
- [ ] Integração com banco de dados
- [ ] Implementação de CI/CD com GitHub Actions
- [ ] Containerização com Docker

---

## 🎓 Contexto acadêmico

Projeto desenvolvido como parte da **Formação Node.js da Digital Innovation One (DIO)**, explorando a construção de soluções backend aplicadas a necessidades do comércio eletrônico.

O desenvolvimento complementa meus estudos em Análise e Desenvolvimento de Sistemas e Engenharia de Software.

---

## 👩‍💻 Desenvolvedora

<div align="center">

<a href="https://github.com/gabrielaalvesx">
  <img src="https://github.com/gabrielaalvesx.png" width="120px" alt="Gabriela Alves"/>
</a>

### Gabriela Alves

**Estudante de Análise e Desenvolvimento de Sistemas e Engenharia de Software**

Desenvolvimento Backend • JavaScript • Node.js • Engenharia de Software

[![GitHub](https://img.shields.io/badge/GitHub-gabrielaalvesx-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/gabrielaalvesx)

---

⭐ Se este projeto foi útil para você, considere deixar uma estrela no repositório!

**Desenvolvido com 💜 por Gabriela Alves**

</div>

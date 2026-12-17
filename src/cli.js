import { createInterface } from 'node:readline'
import { stdin, stdout } from 'node:process'
import QRCode from 'qrcode'
import { gerar, validarLink, cores } from './gerador.js'

async function mostrar(dados) {
  const arquivo = await gerar(dados)
  console.log('\nSalvo em ' + arquivo)
  if (!stdout.isTTY) return
  const qr = await QRCode.toString(dados.link.trim(), { type: 'terminal', small: true, margin: 4 })
  if (qr.split('\n')[0].replace(/\x1b\[[0-9;]*m/g, '').length < stdout.columns)
    console.log(qr)
  else console.log('Amplie o terminal para visualizar o próximo código ou abra o arquivo salvo.')
}

async function iniciar() {
  const args = process.argv.slice(2)
  if (args.includes('--help') || args.length > 4) {
    console.log('Uso: npm start -- "LINK" "NOME" [preto|azul|verde|roxo] [png|svg]')
    if (args.length > 4) process.exitCode = 1
    return
  }
  if (args.length) {
    const [link, nome, cor, formato] = args
    return mostrar({ link, nome, cor, formato })
  }
  console.log('\nVITRINE QR  /  Gerador de QR Codes para produtos\n')
  const rl = createInterface({ input: stdin, output: stdout })
  const linhas = rl[Symbol.asyncIterator]()
  async function perguntar(mensagem, padrao = '') {
    stdout.write(mensagem + ' ')
    const linha = await linhas.next()
    if (linha.done) throw new Error('Entrada encerrada.')
    return linha.value.trim() || padrao
  }
  async function escolher(opcoes) {
    while (true) {
      const valor = (await perguntar(opcoes.join(' / ') + ' [' + opcoes[0] + '] >', opcoes[0])).toLowerCase()
      if (opcoes.includes(valor)) return valor
      console.log('Digite uma das opções acima.')
    }
  }
  try {
    do {
      let link
      while (!link) {
        const entrada = await perguntar('Link do produto >')
        try { link = validarLink(entrada) } catch (erro) { console.log(erro.message) }
      }
      const nome = await perguntar('Nome do produto [produto] >')
      const cor = await escolher(Object.keys(cores))
      const formato = await escolher(['png', 'svg'])
      await mostrar({ link, nome, cor, formato })
    } while (/^s(im)?$/i.test(await perguntar('Gerar outro? [s/N] >')))
  } finally { rl.close() }
}

iniciar().catch(erro => {
  console.error('Erro: ' + erro.message)
  process.exitCode = 1
})

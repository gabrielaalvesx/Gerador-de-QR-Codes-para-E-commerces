import QRCode from 'qrcode'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

export const cores = { preto: '#111111', azul: '#143C84', verde: '#005645', roxo: '#552484' }

export function validarLink(texto) {
  const link = texto.trim()
  if (!/^https?:\/\/[^/]/i.test(link) || /[\s\\\x00-\x1f]/.test(link) || !URL.canParse(link))
    throw new Error('Digite um link completo com https:// ou http://, sem espaços.')
  const url = new URL(link)
  if (url.username || url.password) throw new Error('Remova as credenciais do link.')
  return link
}

export async function gerar({ link, nome = '', cor = 'preto', formato = 'png', pasta = 'saida' }) {
  link = validarLink(link)
  if (!Object.hasOwn(cores, cor)) throw new Error('Escolha preto, azul, verde ou roxo.')
  if (!['png', 'svg'].includes(formato)) throw new Error('Escolha png ou svg.')
  const slug = nome.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').slice(0, 64).replace(/^-|-$/g, '') || 'produto'
  const opcoes = { margin: 4, errorCorrectionLevel: 'M', color: { dark: cores[cor], light: '#ffffff' } }
  let conteudo
  try {
    conteudo = formato === 'png'
      ? await QRCode.toBuffer(link, { ...opcoes, width: 1024 })
      : await QRCode.toString(link, { ...opcoes, type: 'svg' })
  } catch (erro) {
    if (/too big/i.test(erro.message)) throw new Error('Link longo demais para um QR Code. Use um endereço menor.')
    throw erro
  }
  await mkdir(pasta, { recursive: true })
  for (let i = 1; ; i++) {
    const arquivo = resolve(pasta, 'qr-' + slug + (i === 1 ? '' : '-' + i) + '.' + formato)
    try {
      await writeFile(arquivo, conteudo, { flag: 'wx' })
      return arquivo
    } catch (erro) {
      if (erro.code !== 'EEXIST') throw erro
    }
  }
}

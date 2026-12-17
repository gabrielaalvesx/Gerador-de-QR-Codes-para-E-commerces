import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { PNG } from 'pngjs'
import jsQR from 'jsqr'
import { gerar, validarLink, cores } from '../src/gerador.js'

const link = 'https://example.com/camiseta?cor=azul&tamanho=M#oferta'
async function temporaria(t) {
  const pasta = await mkdtemp(join(tmpdir(), 'vitrine-'))
  t.after(() => rm(pasta, { recursive: true, force: true }))
  return pasta
}

test('rejeita entradas inválidas e credenciais', () => {
  for (const s of ['', 'loja', 'https://', 'https://a b', 'ftp://x', 'https://user:senha@site.com'])
    assert.throws(() => validarLink(s))
})

for (const cor of Object.keys(cores)) {
  test('leitura do PNG em ' + cor, async t => {
    const arquivo = await gerar({ link, cor, pasta: await temporaria(t) })
    const { data, width, height } = PNG.sync.read(await readFile(arquivo))
    assert.equal(jsQR(new Uint8ClampedArray(data), width, height)?.data, link)
  })
}

test('SVG preserva a cor e evita sobrescrita e caminhos externos', async t => {
  const pasta = await temporaria(t)
  const dados = { link, nome: '../Tênis Azul', cor: 'azul', formato: 'svg', pasta }
  const primeiro = await gerar(dados)
  assert.equal(primeiro, join(pasta, 'qr-tenis-azul.svg'))
  assert.equal(await gerar(dados), join(pasta, 'qr-tenis-azul-2.svg'))
  assert.match(await readFile(primeiro, 'utf8'), /<svg.*#143C84/i)
})

test('rejeita cor e formato desconhecidos', async () => {
  await assert.rejects(gerar({ link, cor: 'branco' }), /preto/)
  await assert.rejects(gerar({ link, formato: 'exe' }), /png/)
})

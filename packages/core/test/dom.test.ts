import { expect, test, describe } from 'vitest'
import { parseHTML } from 'linkedom'
import {DomRuntimeContext} from '@/context/runtime'
import { buildPatches } from '@/patch/patchBuilder'
import { generateFullIR } from '@/ir/fullIr'
import { flush} from '@/context/scheduler'
// import { sum } from './sum.js'

test('adds 1 + 2 to equal 3', () => {
  expect(1+ 2).toBe(3)
})

describe('linkedom 测试', () => {

  const {document, MutationObserver, Node} = parseHTML(`
<!doctype html>
<html lang="en">
  <head>

    <meta charset="UTF-8" />
    <link rel="icon" type="image/png" href="https://p0.ssl.qhimg.com/t110b9a9301a422c5bf14674b02.png" />
    <link rel="stylesheet" href="https://s2.ssl.qhres2.com/static/365caa2cde46b94d.css" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>360搜索Agent，你的全能搜索助手</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
    `)
  const ctx = new DomRuntimeContext()
  ctx.Node = Node
  // const patchs = buildPatches(ctx, document)
  const fullIr = generateFullIR(ctx, document)




  queueMicrotask(() => {
    console.log('queueMicrotask000')
  })


  const observe = new MutationObserver(function (records) {
    console.log('mutations:')
    for (const record of records) {
      ctx.dirty.mark(ctx.nodeIds.getId(record.target));

      record.addedNodes.forEach((n) => ctx.dirty.mark(ctx.nodeIds.getId(n)));
      record.removedNodes.forEach((n) => ctx.dirty.mark(ctx.nodeIds.getId(n)));
    }
    const patches = flush(ctx)



    console.log(patches)
  })
  observe.observe(document.body, {
    childList: true,
    subtree: true,
    attributeOldValue: true,
  })

  queueMicrotask(() => {
    console.log('queueMicrotask-----11111')
  })

  document.querySelector('#root')?.setAttribute('class', 'app')

  queueMicrotask(() => {
    console.log('queueMicrotask')
  })
  test('dom', () => {
    expect(1).toBe(1)
  })
})

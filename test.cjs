const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(src)
const {parse,render}=new Function(src.split('let data,ids')[0]+';return {parse,render}')()
const a={sender:'secretID',timestamp:1704038400,content:'秘密消息',accountName:'<img>',platformMessageId:'1'}
const b={sender:'b',timestamp:1704038399000,type:1}
const d=parse(JSON.stringify({messages:[a,a,b,{sender:'SYSTEM'},{}]}))
assert.equal(d.skipped,3)
assert.equal(d.rows[0].date,'2024-01-01')
assert.equal(d.rows[1].date,'2023-12-31')
assert.equal(parse([a,b].map(x=>JSON.stringify(x)).join('\n')).rows.length,2)
assert.doesNotMatch(render(d,'','9','',false),/secretID|秘密|img/)
assert.match(render(d,'','9',a.sender,true),/&lt;img&gt;/)
assert.match(render(d,'2024','9','b',false),/没有消息/)
assert.throws(()=>parse('[]'))
console.log('OK')

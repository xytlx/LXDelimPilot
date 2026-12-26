// Test the code shipped in the offline page. No browser or build step.
const {readFileSync}=require('node:fs'), vm=require('node:vm')
const assert=require('node:assert/strict'), {test}=require('node:test')
const html=readFileSync(process.argv[2] || 'LXDelimPilot.html','utf8')
const code=html.match(/<script id="core">([\s\S]*?)<\/script>/)?.[1]
assert.ok(code,'The app embeds its parser')
const {parse,inspect,encode,flag,decode,names,limits}=vm.runInThisContext(code+'\nPilot')
const separators=[',',';','\t']

test('UTF-8 is strict, consumes one BOM and rejects binary and empty input',()=>{
  assert.equal(decode(Buffer.from('\ufeff顺序')), '顺序')
  assert.equal(decode(Buffer.from('\ufeff\ufeffx')), '\ufeffx')
  for(const bad of [Buffer.from([0x80]),Buffer.from([0xff,0xfe,65]),Buffer.from('t\0x'),Buffer.from('\ufeff')])
    assert.throws(()=>decode(bad))
})
test('strict quotes, mixed record endings, no phantom row or numeric coercion',()=>{
  assert.deepEqual(parse('a,b,c\r\n"ab""c","x\ry\nz",\n, ,0\r0002,"3,50",3.50',',').rows,
    [['a','b','c'],['ab"c','x\ry\nz',''],['',' ','0'],['0002','3,50','3.50']])
  assert.deepEqual(parse('""\r\n\nx\n',',').rows,[[''],[''],['x']])
  for(const [s,e] of [['"x','open'],['a,b\n"c"x,d','after'],['a,b\nc"d,e','quote'],['a,b\nc','width'],['a,b\n\n1,2','width']])
    assert.equal(parse(s,',').error,e)
  assert.equal(parse('x,y\n"one\ntwo",2\n3',',').at,3)
})
test('no silent choice for ambiguous, broken, or thin evidence',()=>{
  for(const s of ['a,b;c\n1,2;3','ID\n0001','1,2,3','a,b\n1','a,b\n1,"x','a;b\n1;2;3'])
    assert.equal(inspect(s).auto,null,s)
  assert.equal(inspect('ID;value\n0001;3,14\n0002;1,23').auto,1)
  assert.equal(inspect('ID\tvalue\nx\t"1,2"\ny\t3').auto,2)
  assert.equal(inspect('a,b\n"1;2",3').auto,0)
})
test('limits fail closed',()=>{
  assert.equal(parse('x,'.repeat(limits.cols)+'x',',').error,'limit')
  assert.equal(parse('a\n'.repeat(limits.rows+1),',').error,'limit')
  assert.equal(parse('x'.repeat(limits.field+1),',').error,'limit')
})
test('exact round trip for each output, including empty final records and embedded BOM',()=>{
  const atoms=['',' x ','0042','01234567890123456','1.234,10','-3.5','\n','\r\n','\r','"\t";',',','合计','🍐','\ufeff','=4+1']
  for(const sep of separators)for(let k=1;k<=12;k++){
    const rows=Array.from({length:40},(_,i)=>Array.from({length:k},(_,j)=>atoms[(13+i+j*7)%atoms.length]))
    rows.push(Array(k).fill(''))
    assert.deepEqual(parse(decode(encode(rows,sep,false)),sep).rows,rows)
  }
})
test('risk flags and intentional prefixing preserve identifiers',()=>{
  const risk=['=1+1',' \u200b@a','+45','-1','\t1','\r2','\n3','＋4','＝5','＠6','－7','\ufeff=x']
  for(const s of risk)assert.equal(flag(s),'formula',s)
  assert.equal(flag('000023'),'zero')
  assert.equal(flag('1234567890123456'),'long')
  assert.equal(flag('0.45'),'')
  const row=risk.concat(['000003','2.4','a=b',''])
  assert.deepEqual(parse(decode(encode([row],';',true)),';').rows,[risk.map(s=>"'"+s).concat(row.slice(risk.length))])
})
test('flat, unique output names even on case-insensitive file systems',()=>{
  const ns=names(['a.csv','A.tsv','a.csv','../x\\..\\z.csv','CON.csv','坏\u202etxt.csv','b'.repeat(280)+'.csv'],[0,1,2,0,0,1,2])
  assert.equal(new Set(ns.map(n=>n.toUpperCase())).size,7)
  assert.ok(ns.every(n=>!/[\\/\u202e:*?]/.test(n)&&!n.startsWith('.')&&n.length<180))
  assert.match(ns[2],/\.tsv$/)
})

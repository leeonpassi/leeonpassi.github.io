const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync('index.html','utf8')
for(const name of ['agent-lab','process-dna','cortex','darwins-playground','delhi-in-60']){
 assert(html.includes('https://leeonpassi.github.io/'+name+'/'))
 assert(html.includes('https://github.com/leeonpassi/'+name))
}
for(const [,id] of html.matchAll(/href="#([^"]+)"/g))assert(html.includes('id="'+id+'"'))
for(const file of ['style.css','field.js'])assert(fs.existsSync(file))
new Function(fs.readFileSync('field.js','utf8'))
assert.equal(html.match(/<details>/g).length,5)
assert.equal(html.split('https://www.linkedin.com/in/leeonpassi/').length-1,2)
for(const repo of ['smart-claims-lab','ornativa-flowise','agentic-ai-course','loan-underwriting-copilot'])assert(html.includes('github.com/leeonpassi/'+repo))

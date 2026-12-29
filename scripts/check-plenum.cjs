const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),React=require('react'),{renderToStaticMarkup}=require('react-dom/server'),{buildSync}=require('esbuild');
function moduleAt(file){const code=buildSync({entryPoints:[file],bundle:true,format:'cjs',loader:{'.css':'empty'},external:['react'],write:false}).outputFiles[0].text,sandbox={require,console,module:{exports:{}},exports:{},location:{pathname:'/work/plenum/',hash:''},matchMedia:()=>({matches:false}),localStorage:{getItem:()=>null}};vm.runInNewContext(code,sandbox);return sandbox.module.exports}
const {taskIds,getPlenumTasks}=moduleAt('src/plenum/story.js'),Page=moduleAt('src/plenum/PlenumStory.jsx').default;
assert.deepEqual([...taskIds],['method']);
const shape=html=>html.replace(/<source[^>]*>/g,'').match(/<(?:section|figure|video|img|table|tr|dl|dt|li|h[1-4]|p)\b/g).join('');
const layouts={};
for(const lang of ['ru','en'])for(const task of [undefined,...getPlenumTasks(lang).map(t=>t.id)]){
 const html=renderToStaticMarkup(React.createElement(Page,{lang,initialTask:task,paused:true})),name=`${lang} ${task||'case'}`;
 assert.equal((html.match(/<h1\b/g)||[]).length,1,name);assert.ok(!html.includes('undefined')&&!html.includes('NaN'),name);
 assert.ok(!html.includes('Для Яна')&&!html.includes('Демо страницы'),name+' has no working notes');
 if(lang==='en')assert.equal(/[А-Яа-яЁё]/.test(html),false,'English Plenum has no Russian strings: '+name);
 for(const [,file] of html.matchAll(/(?:src|poster)="(\/assets\/plenum\/[^"]+)"/g))assert.ok(fs.existsSync('public'+file),name+' '+file);
 assert.ok(html.includes(`href="${lang==='en'?'/en':''}/work/plenum/${task?'':'method/'}"`),name+' links the case and its method page');
 const key=task||'case';if(layouts[key])assert.equal(shape(html),layouts[key],'both languages have the same structure: '+key);else layouts[key]=shape(html);
}
const {content}=moduleAt('src/content.js'),{getCaseStudies}=moduleAt('src/caseStudies.js');
for(const lang of ['ru','en']){
 const cases=getCaseStudies(content[lang].work.cases,lang);for(const id of ['plenum','aio']){const p=cases.find(p=>p.id===id);assert.equal(p.cover.path,`/assets/covers/${id}.png`);const bytes=fs.readFileSync('public'+p.cover.path);assert.equal(bytes.readUInt32BE(16),p.cover.width);assert.equal(bytes.readUInt32BE(20),p.cover.height);assert.equal(p.status,'ready')}
 const copy=JSON.stringify(content[lang]);assert.ok(!copy.includes('A2')&&!copy.includes('B1'),'language level removed from website copy');assert.ok(!/\b[Cc]ontributed\b|[Уу]частвовал(?:\s|[.,])/.test(JSON.stringify(cases)),'direct authorship copy');
}
assert.ok(fs.existsSync('dist/work/plenum/index.html')&&fs.existsSync('dist/en/work/plenum/method/index.html'));
console.log('PASS: Plenum case and method page in RU/EN with matching structure, existing media, no working notes, shared supplied covers and direct authorship.');

const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),out=path.join(root,'out');
const read=relative=>fs.readFileSync(path.join(out,relative),'utf8');
function graphs(html){return [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(match=>{const value=JSON.parse(match[1]);return value['@graph']||[value]})}
const artist=fs.existsSync(path.join(root,'app/gazette/articles.ts'));
const origin=artist?'https://sanchitbabbar.com':'https://studiosanch.com';
const identity=graphs(read('index.html'));const person=identity.find(node=>node['@type']==='Person')||identity.find(node=>node['@type']==='WebSite')?.about;
assert(person?.jobTitle?.includes('Designer'),'official identity must include Designer');
const robots=read('robots.txt');for(const bot of ['OAI-SearchBot','PerplexityBot'])assert(robots.includes(bot));
if(artist){
 const ts=require('typescript'),vm=require('node:vm');const source=ts.createSourceFile('reviews.tsx',fs.readFileSync(path.join(root,'app/reviews/page.tsx'),'utf8'),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);let initializer;function visit(node){if(ts.isVariableDeclaration(node)&&node.name.getText(source)==='reviews')initializer=node.initializer;ts.forEachChild(node,visit)}visit(source);const reviews=vm.runInNewContext('('+initializer.getText(source)+')',Object.create(null),{timeout:1000});
 for(const prefix of ['', 'fr/'])for(const section of ['about','reviews']){const html=read(prefix+section+'/index.html');assert(html.includes('rel="canonical" href="'+origin+'/'+prefix+section+'/"'));assert(/hreflang="en"/i.test(html)&&/hreflang="fr"/i.test(html));const nodes=graphs(html);if(section==='reviews'){const page=nodes.find(node=>node['@type']==='CollectionPage');assert.equal(page.hasPart.length,reviews.length);page.hasPart.forEach((quote,index)=>{assert.equal(quote.text,reviews[index].content);assert.equal(quote.creator.name,reviews[index].author)});assert(!JSON.stringify(page).includes('AggregateRating'))}}
 const feed=read('feeds/gazette.xml');assert.equal((feed.match(/<item>/g)||[]).length,7);
 for(const [slug,file]of [['the-curiosity-wonders-why','curiosity-wonders-why.json'],['when-i-was-little','when-i-was-little.json']]){const html=read('gazette/'+slug+'/index.html'),article=graphs(html).find(node=>node['@type']==='Article');assert(article.description);assert(article.author.name==='Sanchit Babbar');const paragraphs=JSON.parse(fs.readFileSync(path.join(root,'app/gazette',file),'utf8'));assert(article.articleBody.endsWith(paragraphs.join('\n\n')));assert(feed.includes('/gazette/'+slug+'/'))}
 console.log('PASS profile canonicals and languages, exact source testimonials without ratings, Gazette article metadata and discovery feed.');
}else for(const relative of ['about.html','fr/about.html'])assert(graphs(read(relative)).some(node=>node['@type']==='AboutPage'));
console.log('PASS Designer identity, search-bot access, structured data and public search metadata.');

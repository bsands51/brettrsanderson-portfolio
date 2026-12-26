import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = 'https://www.brettrsanderson.com';
const sitePages = ['index.html','portfolio/index.html','consulting/index.html','privacy/index.html'];
const intro = 'Original perspectives and practical frameworks on product marketing, advertising technology, go-to-market strategy and the evolving role of AI';
const read = (p) => fs.readFileSync(path.join(root,p),'utf8');
const escape = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const jsonScript = (o) => JSON.stringify(o).replace(/</g,'\\u003c');
const route = (a) => '/insights/'+a.slug+'/';
const niceDate = (s) => new Intl.DateTimeFormat('en-US',{dateStyle:'medium',timeZone:'UTC'}).format(new Date(s+'T00:00:00Z'));
const validDate = (s) => typeof s==='string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0,10)===s;
const safeUrl = (s) => typeof s==='string' && (/^https?:\/\//i.test(s) || (/^\/(?!\/)/.test(s) && !s.includes('\\')) || /^#[\w-]+$/.test(s) || /^mailto:[^\s]+$/i.test(s));
function fail(message) { throw new Error(message); }
function validAsset(url) {
  if (typeof url !== 'string' || !/^\/insights\/assets\/[a-zA-Z0-9][a-zA-Z0-9_./-]*\.(webp|png|jpe?g|avif)$/i.test(url) || url.includes('..')) return false;
  return fs.existsSync(path.join(root,url)) && fs.statSync(path.join(root,url)).isFile();
}
export function parseArticle(text, filename, {verifyAsset=validAsset}={}) {
  // JSON front matter is deterministic, easy to generate, and requires no YAML library.
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) fail(filename+': expected JSON front matter between --- lines');
  let m; try {m=JSON.parse(match[1]);} catch(e){fail(filename+': invalid JSON front matter: '+e.message);}
  if (!m || typeof m !== 'object' || Array.isArray(m)) fail(filename+': metadata must be an object');
  if (m.draft === true) return null;
  if (m.draft !== false) fail(filename+': explicitly set draft to false for an approved article');
  for (const k of ['title','slug','description','category','date','image','imageAlt']) if (typeof m[k]!=='string'||!m[k].trim()) fail(filename+': missing '+k);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(m.slug) || ['assets','content','private-drafts','preview','index','rss','build','article-template'].includes(m.slug)) fail(filename+': invalid/reserved slug');
  if (!validDate(m.date)) fail(filename+': invalid date (YYYY-MM-DD)');
  if (m.updated && (!validDate(m.updated)||m.updated<m.date)) fail(filename+': invalid updated date');
  if (m.featured!==undefined && typeof m.featured!=='boolean') fail(filename+': featured must be boolean');
  if (!Array.isArray(m.tags)||m.tags.some(t=>typeof t!=='string'||!t.trim())) fail(filename+': tags must be a string array');
  if (!verifyAsset(m.image)) fail(filename+': image must be an existing image in /insights/assets/');
  const body=match[2].trim();
  if(!body) fail(filename+': empty article');
  const tokens=marked.lexer(body);
  marked.walkTokens(tokens,t=>{
    if(t.type==='html') fail(filename+': raw HTML is not allowed');
    if(t.type==='heading'&&t.depth===1) fail(filename+': title is generated; use level-two or lower headings');
    if(['link','image'].includes(t.type)&&!safeUrl(t.href)) fail(filename+': unsafe or non-root-relative URL: '+t.href);
    if(t.type==='image' && (!t.text?.trim() || !verifyAsset(t.href))) fail(filename+': inline images require alt text and an existing local asset');
  });
  const html=marked.parser(tokens);
  const words=body.replace(/\s+/g,' ').trim().split(' ').length;
  return {...m,author:'Brett Sanderson',html,readingTime:Math.max(1,Math.ceil(words/220))};
}
const addNav = (fragment,active=false) => {
  if (/href=["']\/insights\/["']/.test(fragment)) return fragment;
  const pattern=/<a\b[^>]*href=["']\/portfolio\/["'][^>]*>Portfolio<\/a>/;
  if (!pattern.test(fragment)) fail('Portfolio navigation anchor missing; cannot insert Insights safely');
  return fragment.replace(pattern, a => a+'\n        <a href="/insights/"'+(active?' aria-current="page"':'')+'>Insights</a>');
};
function shellPart(home, type) {
  const match=home.match(new RegExp('<'+type+'\\b[^>]*class="[^"]*site-'+type+'[^"]*"[^>]*>[\\s\\S]*?<\\/'+type+'>'));
  if (!match) fail('Homepage '+type+' not found');
  return match[0];
}
function meta(a, preview=false) {
  const url=base+(a?route(a):'/insights/');
  const title=a?a.title+' | Brett Sanderson':'Insights | Brett Sanderson';
  const description=a?a.description:intro;
  const image=base+(a?a.image:'/assets/images/brand/og-image.png');
  const author={'@type':'Person','@id':base+'/#person',name:'Brett Sanderson',url:base+'/'};
  const schema=a?{'@context':'https://schema.org','@type':'BlogPosting','@id':url+'#article',headline:a.title,description,datePublished:a.date,dateModified:a.updated||a.date,author,publisher:author,image:[image],mainEntityOfPage:url,isPartOf:{'@id':base+'/#website'},articleSection:a.category,keywords:a.tags.join(', ')}:{'@context':'https://schema.org','@type':'CollectionPage','@id':url+'#webpage',name:'Insights',description,url,isPartOf:{'@id':base+'/#website'},author};
  let fields=[['description',description],['author','Brett Sanderson'],['robots',preview?'noindex, nofollow':'index, follow'],['twitter:card','summary_large_image'],['twitter:title',title],['twitter:description',description],['twitter:image',image]];
  let og=[['og:type',a?'article':'website'],['og:title',title],['og:description',description],['og:url',url],['og:image',image],['og:site_name','Brett Sanderson']];
  if(a) {og.push(['og:image:alt',a.imageAlt],['article:published_time',a.date],['article:modified_time',a.updated||a.date]);}
  return fields.map(([n,c])=>'<meta name="'+n+'" content="'+escape(c)+'">').concat(og.map(([n,c])=>'<meta property="'+n+'" content="'+escape(c)+'">')).join('\n  ')+'\n  <link rel="canonical" href="'+escape(url)+'">'+(preview?'':'\n  <script type="application/ld+json">'+jsonScript(schema)+'</script>');
}
function art(a,linked=true) {
  const image='<img src="'+escape(a.image)+'" alt="'+escape(a.imageAlt)+'" '+(linked?'loading="lazy"':'')+' decoding="async">';
  return linked?'<a class="insights-art" href="'+route(a)+'" tabindex="-1" aria-hidden="true">'+image+'</a>':'<div class="insights-art insights-cover">'+image+'</div>';
}
const directionArrow = '<svg class="site-direction-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>';
function categoryLine(a) {return '<p class="insights-category">'+escape(a.category)+'</p>';}
function readingLine(a) {return '<p class="insights-reading"><time datetime="'+a.date+'">'+niceDate(a.date)+'</time> &nbsp;·&nbsp; '+a.readingTime+' min read</p>';}
function entry(a) {return '<article class="insights-entry">'+art(a)+'<div>'+categoryLine(a)+'<h3><a href="'+route(a)+'">'+escape(a.title)+'</a></h3><p class="insights-deck">'+escape(a.description)+'</p>'+readingLine(a)+'</div><a class="insights-arrow" aria-label="Read '+escape(a.title)+'" href="'+route(a)+'">'+directionArrow+'</a></article>';}
function indexMain(articles,demo) {
  const feature=articles.find(a=>a.featured)||articles[0];
  const rest=articles.filter(a=>a!==feature);
  return '<main class="section-wrap insights-main" id="main-content"><section class="insights-intro"><h1>Insights</h1><p>'+intro+'</p></section>'+ (demo?'<p class="insights-preview-note">Design preview · Illustrative titles and artwork, not published articles.</p>':'')+(feature?'<section class="insights-feature" aria-label="Featured article">'+art(feature)+'<div>'+categoryLine(feature)+'<h2><a href="'+route(feature)+'">'+escape(feature.title)+'</a></h2><p class="insights-deck">'+escape(feature.description)+'</p>'+readingLine(feature)+'<a class="insights-read" href="'+route(feature)+'">Read article <span class="insights-arrow" aria-hidden="true">'+directionArrow+'</span></a></div></section>':'<p class="insights-empty">New articles will appear here.</p>')+(rest.length?'<section class="insights-list" aria-label="Latest thinking"><h2>Latest thinking</h2>'+rest.map(entry).join('')+'</section>':'')+'</main>';
}
function articleMain(a,articles,demo) {
  const related=articles.filter(b=>b!==a).sort((x,y)=>((y.category===a.category)-(x.category===a.category))+(y.tags.filter(t=>a.tags.includes(t)).length-x.tags.filter(t=>a.tags.includes(t)).length)).slice(0,3);
  return '<main class="section-wrap insights-article" id="main-content"><article><header class="insights-article-header"><a class="insights-back" href="/insights/"><span class="insights-back-arrow" aria-hidden="true">'+directionArrow+'</span> Insights</a>'+(demo?'<p class="insights-preview-note">Design preview · Sample article, not published.</p>':'')+categoryLine(a)+'<h1>'+escape(a.title)+'</h1><p class="insights-deck">'+escape(a.description)+'</p><p class="insights-meta">Brett Sanderson &nbsp;·&nbsp; <time datetime="'+a.date+'">'+niceDate(a.date)+'</time> &nbsp;·&nbsp; '+a.readingTime+' min read'+(a.updated?' &nbsp;·&nbsp; Updated '+niceDate(a.updated):'')+'</p></header>'+art(a,false)+'<div class="insights-prose">'+a.html+'</div></article>'+(related.length?'<section class="insights-list insights-related"><h2>Related articles</h2>'+related.map(entry).join('')+'</section>':'')+'</main>';
}
function demoArticles() {
  const examples=[['rethinking-product-marketing','Rethinking product marketing in the age of AI','Product marketing','How emerging technology is reshaping the way marketing teams create value, make decisions and bring strategy to market.'],['next-chapter-programmatic','The next chapter of programmatic advertising','Advertising & technology','Examining the structural changes reshaping the advertising ecosystem.'],['ai-enabled-gtm','Building an AI-enabled go-to-market system','AI & automation','A practical framework for connecting intelligence, strategy and execution.'],['why-positioning-breaks-down','Why positioning breaks down','Strategy','Understanding the gap between strategic intent and market perception.']];
  return examples.map(([slug,title,category,description],i)=>({slug:'preview-'+slug,title,category,description,date:'2026-12-25',tags:[],featured:i===0,readingTime:[8,6,10,5][i],image:'/assets/images/brand/glass-hero.png',imageAlt:'Existing Ruri brand artwork used as an illustrative placeholder',html:'<p>This is sample text for reviewing the article layout. The final article will be generated from an approved Markdown file.</p><h2>Article section heading</h2><p>The typography, line length, spacing and links shown here will be shared across every article. No manual HTML editing is needed for subsequent publications.</p><blockquote>Original ideas deserve a clear, consistent presentation.</blockquote><p>Return to <a href="/insights/">Insights</a> to explore the index.</p>'}));
}
export function build({preview=false,output=path.join(root,'dist')}={}) {
  if (path.resolve(output)!==path.join(root,'dist')) fail('Build output must be dist');
  const home=read('index.html');
  const template=read('insights/article.template.html');
  const header=addNav(shellPart(home,'header'),true), footer=addNav(shellPart(home,'footer'),true);
  const sharedStyles=home.match(/<link\b[^>]*>/g).filter(s=>/fonts\.googleapis|fonts\.gstatic|\/favicon\.svg|\/assets\/css\/(site|site-pages|brand)\.css/.test(s)).join('\n  ');
  const analytics=home.match(/<!-- Google Analytics 4 \(production only\) -->[\s\S]*?<\/script>/)?.[0]||'';
  if(!analytics) fail('Homepage analytics snippet missing');
  const articles=fs.readdirSync(path.join(root,'insights/content')).filter(s=>s.endsWith('.md')).map(f=>parseArticle(read('insights/content/'+f),f)).filter(Boolean).sort((a,b)=>b.date.localeCompare(a.date)||a.slug.localeCompare(b.slug));
  if(new Set(articles.map(a=>a.slug)).size!==articles.length) fail('Duplicate article slugs');
  if(articles.filter(a=>a.featured).length>1) fail('Only one article may be featured');
  const demo=preview&&articles.length===0;
  const visible=demo?demoArticles():articles;
  // Until Kit supplies the real embed, this is explicitly a non-submitting preview.
  // Do not render an inactive subscription form in production.
  const signup=preview?'<section class="section-wrap insights-signup" aria-labelledby="insights-signup-title"><h2 id="insights-signup-title">Stay informed</h2><p>Receive new articles and perspectives directly in your inbox</p><form class="insights-signup-form" aria-label="Subscription form preview (not connected)"><label class="insights-signup-label" for="insights-signup-email">Your email address</label><input id="insights-signup-email" type="email" name="email" autocomplete="email" placeholder="Your email address" disabled><button type="button" disabled>Subscribe '+directionArrow+'</button></form></section>':'';
  const render=(title,metadata,main)=>template.replace(/\{\{(\w+)\}\}/g,(_,k)=>({title:escape(title),metadata,main,header,footer,sharedStyles,analytics,signup})[k]??fail('Unknown template token: '+k));
  // Rebuild from an explicit allowlist. The public tree never contains source Markdown,
  // private drafts, templates, build scripts, or developer files.
  fs.rmSync(output,{recursive:true,force:true});fs.mkdirSync(output,{recursive:true});
  const write=(p,c)=>{const f=path.join(output,p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,c);};
  for(const item of ['assets','favicon.svg','robots.txt']) fs.cpSync(path.join(root,item),path.join(output,item),{recursive:true});
  fs.cpSync(path.join(root,'insights/assets'),path.join(output,'insights/assets'),{recursive:true,filter:(src)=>fs.statSync(src).isDirectory()||/\.(webp|png|jpe?g|avif)$/i.test(src)});
  write('insights/insights.css',read('insights/insights.css'));
  for(const p of sitePages){
    let html=read(p);
    for(const type of ['header','footer']) {const fragment=shellPart(html,type);html=html.replace(fragment,()=>addNav(fragment));}
    html=html.replace(/<link\b[^>]*href="\/assets\/css\/brand\.css[^"]*"[^>]*>/,m=>m+'\n  <link rel="stylesheet" href="/insights/insights.css?v=1">');
    if(!html.includes('/insights/insights.css')) fail('Shared stylesheet insertion failed: '+p);
    write(p,html);
  }
  write('insights/index.html',render('Insights | Brett Sanderson',meta(null,preview),indexMain(visible,demo)));
  for(const a of visible) write('insights/'+a.slug+'/index.html',render(a.title+' | Brett Sanderson',meta(a,preview),articleMain(a,visible,demo)));
  const sitemap=read('sitemap.xml').replace('</urlset>',[base+'/insights/',...articles.map(a=>base+route(a))].map(url=>'  <url>\n    <loc>'+escape(url)+'</loc>\n  </url>\n').join('')+'</urlset>');
  write('sitemap.xml',sitemap);
  const rss='<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Brett Sanderson | Insights</title><link>'+base+'/insights/</link><description>'+escape(intro)+'</description><language>en-us</language><atom:link href="'+base+'/insights/rss.xml" rel="self" type="application/rss+xml"/>'+articles.map(a=>'<item><title>'+escape(a.title)+'</title><link>'+base+route(a)+'</link><guid isPermaLink="true">'+base+route(a)+'</guid><description>'+escape(a.description)+'</description><pubDate>'+new Date(a.date+'T00:00:00Z').toUTCString()+'</pubDate><category>'+escape(a.category)+'</category></item>').join('')+'</channel></rss>\n';
  write('insights/rss.xml',rss);
  console.log('Built '+articles.length+' approved article(s)'+(demo?' and '+visible.length+' preview-only samples':'')+' into dist.');
}
if (process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) build({preview:process.argv.includes('--preview')||process.env.VERCEL_ENV==='preview'});

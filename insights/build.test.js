import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parseArticle,build} from './build.js';
const data={title:'A test article',slug:'test-publication',description:'Test description',newsletterTeaser:"When product marketing teams evaluate outcomes, the most meaningful signals often sit outside the headline dashboard. This article examines how strategy, customer insight & commercial execution connect, and why apparently strong results can still conceal important gaps. It introduces a framework for identifying those trade-offs and deciding where the next investment of effort matters most.",date:'2026-12-25',category:'Strategy',tags:['Test'],image:'/insights/assets/test.png',imageAlt:'Test image',draft:false,featured:true};
const md=(overrides={},body='## A heading\n\nA paragraph with **emphasis** and [a link](/portfolio/).')=>'---\n'+JSON.stringify({...data,...overrides},null,2)+'\n---\n'+body+'\n';
test('approved Markdown generates safe HTML and metadata',()=>{
 const a=parseArticle(md(),'test.md',{verifyAsset:()=>true});
 assert.equal(a.slug,data.slug);assert.equal(a.newsletterTeaser,data.newsletterTeaser);assert.match(a.html,/<h2>A heading<\/h2>/);assert.match(a.html,/<strong>emphasis<\/strong>/);assert.equal(a.readingTime,1);
});
test('drafts are omitted; malformed and unsafe content is rejected',()=>{
 const opts={verifyAsset:()=>true};
 assert.equal(parseArticle(md({draft:true}),'draft.md',opts),null);
 for(const overrides of [{draft:undefined},{slug:'../escape'},{date:'2026-02-30'},{imageAlt:''},{tags:'test'},{newsletterTeaser:undefined},{newsletterTeaser:'Too short'},{newsletterTeaser:'word '.repeat(101)},{newsletterTeaser:data.newsletterTeaser+' <b>HTML</b>'},{newsletterTeaser:data.newsletterTeaser+' https://example.com'}]) assert.throws(()=>parseArticle(md(overrides),'bad.md',opts));
 for(const body of ['<script>alert(1)</script>','[bad](javascript:alert%281%29)','# duplicate title']) assert.throws(()=>parseArticle(md({},body),'bad.md',opts));
});
test('end to end: publish, exclude drafts, generate SEO, remove stale pages',()=>{
 const content='insights/content/test-fixture.md',draft='insights/content/test-private-fixture.md',image='insights/assets/test.png';
 for(const p of [content,draft,image]) assert.ok(!fs.existsSync(p),'fixture collision: '+p);
 try {
  fs.writeFileSync(content,md());fs.writeFileSync(draft,md({draft:true,slug:'do-not-publish'},'PRIVATE TEST MARKER'));
  fs.writeFileSync(image,Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR0sAAAAASUVORK5CYII=','base64'));
  build();
  for(const p of ['index.html','portfolio/index.html','consulting/index.html','privacy/index.html']) assert.deepEqual(fs.readFileSync('dist/'+p),fs.readFileSync(p));
  const page=fs.readFileSync('dist/insights/test-publication/index.html','utf8');
  assert.match(page,/"@type":"BlogPosting"/);assert.match(page,/aria-current="page">Insights/);
  assert.match(fs.readFileSync('dist/sitemap.xml','utf8'),/insights\/test-publication\//);
  const rss=fs.readFileSync('dist/insights/rss.xml','utf8');
  assert.match(rss,/insights\/test-publication\//);
  assert.ok(rss.includes('<description>'+data.newsletterTeaser.replace(/&/g,'&amp;')+'</description>'));
  assert.ok(!rss.includes('<description>'+data.description+'</description>'));
  assert.ok(rss.includes('<guid isPermaLink="true">https://www.brettrsanderson.com/insights/test-publication/</guid>'));
  assert.ok(!rss.includes('utm_'));
  assert.ok(page.includes('Test description'));
  assert.ok(!page.includes(data.newsletterTeaser));
  assert.ok(!fs.existsSync('dist/insights/content'));assert.ok(!fs.existsSync('dist/insights/do-not-publish'));assert.ok(!fs.existsSync('dist/insights/build.js'));
  fs.unlinkSync(content);build();assert.ok(!fs.existsSync('dist/insights/test-publication'));
 } finally {for(const p of [content,draft,image]) if(fs.existsSync(p))fs.unlinkSync(p);build({preview:true});}
});

test('Kit form appears on both preview and production; private samples stay excluded',()=>{
  for(const preview of [true,false]) {
    build({preview});
    const page=fs.readFileSync('dist/insights/index.html','utf8');
    assert.match(page,/action="https:\/\/app.kit.com\/forms\/10384493\/subscriptions"/);
    assert.match(page,/name="email_address"/);
    assert.match(page,/data-element="submit"/);
    assert.match(page,/data-uid="45aeff4722"/);
    assert.match(page,/recaptcha&quot;:\{&quot;enabled&quot;:true/);
    assert.match(page,/return_visitor&quot;:\{&quot;action&quot;:&quot;custom_content&quot;,&quot;custom_content&quot;:&quot;Thanks for subscribing!/);
    assert.match(page,/success_message&quot;:&quot;Thanks for subscribing!/);
    assert.match(page,/Built with Kit/);
    assert.match(page,/insights_subscription/);
    assert.doesNotMatch(page,/placeholder="Your email address" disabled/);
    assert.match(page,/noindex, nofollow/);
    assert.doesNotMatch(fs.readFileSync('dist/sitemap.xml','utf8'),/\/insights\//);
    assert.ok(!fs.existsSync('dist/insights/signup.template.html'));
    if(preview) assert.match(fs.readFileSync('dist/insights/preview-rethinking-product-marketing/index.html','utf8'),/id="insights-kit-form"/);
  }
  build({preview:true});
});

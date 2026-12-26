import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parseArticle,build} from './build.js';
const data={title:'A test article',slug:'test-publication',description:'Test description',date:'2026-12-25',category:'Strategy',tags:['Test'],image:'/insights/assets/test.png',imageAlt:'Test image',draft:false,featured:true};
const md=(overrides={},body='## A heading\n\nA paragraph with **emphasis** and [a link](/portfolio/).')=>'---\n'+JSON.stringify({...data,...overrides},null,2)+'\n---\n'+body+'\n';
test('approved Markdown generates safe HTML and metadata',()=>{
 const a=parseArticle(md(),'test.md',{verifyAsset:()=>true});
 assert.equal(a.slug,data.slug);assert.match(a.html,/<h2>A heading<\/h2>/);assert.match(a.html,/<strong>emphasis<\/strong>/);assert.equal(a.readingTime,1);
});
test('drafts are omitted; malformed and unsafe content is rejected',()=>{
 const opts={verifyAsset:()=>true};
 assert.equal(parseArticle(md({draft:true}),'draft.md',opts),null);
 for(const overrides of [{draft:undefined},{slug:'../escape'},{date:'2026-02-30'},{imageAlt:''},{tags:'test'}]) assert.throws(()=>parseArticle(md(overrides),'bad.md',opts));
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
  assert.match(fs.readFileSync('dist/insights/rss.xml','utf8'),/insights\/test-publication\//);
  assert.ok(!fs.existsSync('dist/insights/content'));assert.ok(!fs.existsSync('dist/insights/do-not-publish'));assert.ok(!fs.existsSync('dist/insights/build.js'));
  fs.unlinkSync(content);build();assert.ok(!fs.existsSync('dist/insights/test-publication'));
 } finally {for(const p of [content,draft,image]) if(fs.existsSync(p))fs.unlinkSync(p);build({preview:true});}
});

 test('unconfigured subscription form is preview-only and cannot submit',()=>{
  build({preview:true});
  const preview=fs.readFileSync('dist/insights/index.html','utf8');
  assert.match(preview,/insights-signup-form/);
  assert.match(preview,/placeholder="Your email address" disabled/);
  assert.match(preview,/type="button" disabled>Subscribe/);
  build();
  assert.doesNotMatch(fs.readFileSync('dist/insights/index.html','utf8'),/insights-signup-form/);
  assert.match(fs.readFileSync('dist/insights/index.html','utf8'),/noindex, nofollow/);
  assert.doesNotMatch(fs.readFileSync('dist/sitemap.xml','utf8'),/\/insights\//);
  build({preview:true});
});

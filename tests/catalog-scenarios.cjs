// Run explicitly from the theme root, never alongside the read-only suite.
const { DatabaseSync } = require('node:sqlite');
const { chromium, expect } = require('@playwright/test');
const { randomBytes, randomUUID } = require('node:crypto');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const root = fs.realpathSync('../../..').toLowerCase();
const origin = 'http://localhost:2368';
assert.equal(root, 'd:\\projects\\playfulpython');
assert(!process.env.GHOST_URL || process.env.GHOST_URL === origin);
const config = require(root + '/config.development.json');
assert.equal(config.url, origin + '/');
const file = fs.realpathSync(config.database.connection.filename);
assert.equal(file.toLowerCase(), root + '\\content\\data\\ghost-local.db');
const db = new DatabaseSync(file);
db.exec('PRAGMA busy_timeout=5000');
const all = (sql,...args) => db.prepare(sql).all(...args);
const run = (sql,...args) => db.prepare(sql).run(...args);
assert.equal(all("SELECT value FROM settings WHERE key='active_theme'")[0].value,'playfulpython');
const tag = all("SELECT id FROM tags WHERE slug='hash-course'")[0].id;
const inventory = () => all("SELECT * FROM posts WHERE type='page' AND status='published' AND id IN (SELECT post_id FROM posts_tags WHERE tag_id=?) ORDER BY featured DESC, updated_at DESC",tag);
const courses = inventory();
const catalog = all("SELECT * FROM posts WHERE slug='courses' AND custom_template='custom-catalog'")[0];
assert.equal(courses.length,6);
assert(!courses.some(c=>c.id===catalog.id));
const card = require('../agent/pathways-snippet.json').nodes[0].html;
const example = JSON.parse(card.split('>')[1].split('<')[0]);
const slugs = example.pathways[2].courses;
const day = slug => slug.startsWith('intro-') ? '1 day' : '2 days';
const extra = courses.find(c=>!slugs.includes(c.slug));
const links = () => all('SELECT * FROM posts_tags WHERE tag_id=? ORDER BY id',tag);
const originalLinks = links();
const baseline = () => [inventory(),links(),all('SELECT * FROM posts WHERE id=?',catalog.id)];
const before = baseline();
const id = () => randomBytes(12).toString('hex');
const temp = id();
const insert = (table,row) => run('INSERT INTO '+table+' ('+Object.keys(row).map(k=>'"'+k+'"')+') VALUES ('+Object.keys(row).map(()=>'?')+')',...Object.values(row));
const undo = [];
function edit(row,fields) {
  const keys = Object.keys(fields);
  const sql = 'UPDATE posts SET '+keys.map(k=>k+'=?').join(',')+' WHERE id=?';
  const saved = all('SELECT * FROM posts WHERE id=?',row.id)[0];
  run(sql,...Object.values(fields),row.id);
  undo.push(()=>run(sql,...keys.map(k=>saved[k]),row.id));
}
function untag(row) {
  const link = originalLinks.find(l=>l.post_id===row.id);
  run('DELETE FROM posts_tags WHERE id=?',link.id);
  undo.push(()=>insert('posts_tags',link));
}
function create(row) {
  insert('posts',{...row,id:temp,uuid:randomUUID(),slug:'catalog-check'});
  undo.push(()=>run('DELETE FROM posts WHERE id=?',temp));
}
function configure(data) {
  const lexical = JSON.parse(catalog.lexical);
  const html = card.replace(/>[^]*?</,()=> '>'+JSON.stringify(data)+'<');
  lexical.root.children[0].html=html;
  edit(catalog,{html,lexical:JSON.stringify(lexical)});
}
async function scenario(name, check) {
  try {
    await check();
    console.log('PASS',name);
  } finally {
    db.exec('BEGIN IMMEDIATE');
    for(const restore of undo.reverse()) restore();
    undo.length=0;
    db.exec('COMMIT');
    assert.deepEqual(baseline(),before);
    assert.equal(all('SELECT id FROM posts WHERE id=?',temp).length,0);
  }
}

async function verify(browser) {
  const page = await browser.newPage({viewport:{width:320,height:900}});
  await page.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
  const open = async (path='/courses/') => {
    const res = await page.goto(origin+path,{waitUntil:'domcontentloaded'});
    assert.equal(res.status(),200);
    await page.evaluate(()=>document.fonts.ready);
  };
  const cards = page.locator('[data-workshop]');
  async function grid(count) {
    await open();
    const rows = inventory();
    assert.equal(rows.length,count);
    assert.deepEqual(await cards.evaluateAll(nodes=>nodes.map(n=>[n.dataset.workshop,n.querySelector('h3').textContent,!!n.querySelector('strong')])),rows.map(c=>[c.slug,c.title,!!c.featured]));
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  async function publicChecks() {
    await open('/');
    const promos = await page.locator('.review-courses a.review-action').evaluateAll(nodes=>nodes.map(a=>a.pathname).sort());
    assert.deepEqual(promos,['/intro-agentic/','/intro-rag/']);
    await open('/parsing-data-using-pyparsing/');
    await expect(page.locator('aside.gh-post-upgrade-cta')).toBeVisible();
  }
  await publicChecks();
  await grid(6);
  assert.equal((await page.locator('#learning-pathways').textContent()).trim(),card.split('>')[1].split('<')[0].trim());
  fs.mkdirSync('playwright-report',{recursive:true});
  fs.writeFileSync('playwright-report/catalog-baseline-'+Date.now()+'.json',JSON.stringify(before),{flag:'wx'});
  await scenario('zero workshops',async()=>{
    courses.forEach(untag);
    await grid(0);
    await expect(page.locator('.catalog-grid')).toContainText('No workshops');
    await expect(page.locator('#pathways')).toBeHidden();
    await expect(page.locator('a[href="#pathways"]')).toBeHidden();
  });
  await scenario('single long title without optional fields',async()=>{
    courses.filter(c=>c!==extra).forEach(untag);
    edit(extra,{title:'Engineering'.repeat(18),html:'',custom_excerpt:null,feature_image:null});
    await grid(1);
    await expect(cards.locator('p,span,img')).toHaveCount(0);
    await expect(page.locator('#pathways')).toBeHidden();
  });
  await scenario('five workshops, durations, ordering and renamed links',async()=>{
    edit(extra,{status:'draft'});
    for(const c of courses.filter(c=>c!==extra)) {
      const i = slugs.indexOf(c.slug);
      edit(c,{featured:i%2,updated_at:'2026-01-0'+(i+1)+' 10:00:00',html:'<dl><dt>Duration</dt><dd>'+day(c.slug)+' · sample</dd></dl>',title:'Workshop '+i});
    }
    await grid(5);
    const summaries = page.locator('.branches strong');
    await expect(summaries).toHaveText(['3 workshops · 5 days','3 workshops · 5 days','5 workshops · 8 days']);
    const paths = structuredClone(example.pathways).reverse();
    paths[0].courses.reverse();
    configure({pathways:paths});
    await grid(5);
    assert.deepEqual(await cards.evaluateAll(nodes=>nodes.map(n=>n.dataset.workshop)),[3,1,4,2,0].map(i=>slugs[i]));
    await expect(page.locator('.branches h4')).toHaveText(paths.map(p=>p.title));
    for(const [i,path] of paths.entries()){
      const nodes = page.locator('.branches ol').nth(i).locator('a');
      await expect(nodes).toHaveText(path.courses.map(s=>'Workshop '+slugs.indexOf(s)));
      assert.deepEqual(await nodes.evaluateAll(as=>as.map(a=>a.pathname)),path.courses.map(s=>'/'+s+'/'));
    }
    edit(courses.find(c=>c.slug===slugs[3]),{featured:0});
    await grid(5);
    edit(courses.find(c=>c.slug===slugs[1]),{status:'draft'});
    await grid(4);
    await expect(summaries).toHaveText(['4 workshops · 7 days','3 workshops · 5 days','2 workshops · 4 days']);
  });
  await scenario('publish and unpublish a seventh workshop',async()=>{
    create({...extra,status:'draft',title:'Catalog check',html:'<p>Temporary workshop</p>',lexical:null,custom_template:null});
    insert('posts_tags',{id:id(),tag_id:tag,post_id:temp,sort_order:0});
    undo.push(()=>run('DELETE FROM posts_tags WHERE post_id=?',temp));
    await grid(6);
    edit({id:temp},{status:'published',featured:1});
    await grid(7);
    await expect(cards.first()).toHaveAttribute('href','/catalog-check/');
    await publicChecks();
    edit({id:temp},{status:'draft'});
    await grid(6);
  });
  await scenario('draft preview and published diagnostic isolation',async()=>{
    create({...catalog,status:'draft',published_at:null});
    const draft = new DatabaseSync(file,{readOnly:true});
    const row = draft.prepare('SELECT uuid,lexical FROM posts WHERE id=?').get(temp);
    draft.close();
    assert.equal(JSON.parse(row.lexical).root.children[0].html,card);
    const {LexicalHTMLRenderer} = require('../../../../current/node_modules/@tryghost/kg-lexical-html-renderer');
    const {DEFAULT_NODES} = require('../../../../current/node_modules/@tryghost/kg-default-nodes');
    const renderer = new LexicalHTMLRenderer({nodes:DEFAULT_NODES,onError(e){throw e}});
    const html = await renderer.render(row.lexical);
    assert(html.includes(card));
    edit({id:temp},{html});
    await open('/p/'+row.uuid+'/');
    await expect(page.locator('script#learning-pathways[type="application/json"]')).toHaveCount(1);
    assert.deepEqual(JSON.parse(await page.locator('#learning-pathways').textContent()),example);
    await expect(page.locator('.branches ol')).toHaveCount(3);
    configure({pathways:[{title:'Check',courses:['workshop-preview-agents','/invalid']}]});
    await grid(6);
    await expect(page.locator('#pathways')).toBeHidden();
    assert(!/Learning pathways —|workshop-preview-agents/.test(await page.locator('body').innerText()));
    // Model the same-origin Admin preview parent, using a real Ghost child response.
    await page.route(origin+'/ghost/catalog-frame/',r=>r.fulfill({contentType:'text/html',body:'<iframe src="/courses/"></iframe>'}));
    await open('/ghost/catalog-frame/');
    const main = page.frameLocator('iframe').locator('main');
    await expect(main).toContainText('workshop-preview-agents');
    await expect(main).toContainText('courses[1]');
  });
  await publicChecks();
  await grid(6);
  console.log('Baseline restored');
}

chromium.launch().then(async browser=>{
  try {await verify(browser)} finally {db.close();await browser.close()}
}).catch(error=>{console.error(error);process.exitCode=1});


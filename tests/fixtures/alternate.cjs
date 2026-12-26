const assert = require('node:assert/strict');
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const { DatabaseSync } = require('node:sqlite');

const root = fs.realpathSync('../../..');
const base = 'http://localhost:2368/';
assert.equal(root.toLowerCase(), 'd:\\projects\\playfulpython');
const config = JSON.parse(fs.readFileSync(root + '/config.development.json'));
assert.equal(config.url, base);
const path = root + '/content/data/ghost-local.db';
assert.equal(fs.realpathSync(config.database.connection.filename).toLowerCase(), fs.realpathSync(path).toLowerCase());
const db = new DatabaseSync(path, {timeout:10000});
const {randomBytes, randomUUID} = require('node:crypto');
const id = () => randomBytes(12).toString('hex');
assert.equal(db.prepare("SELECT value FROM settings WHERE key='active_theme'").get().value, 'playfulpython');
const source = db.prepare("SELECT * FROM posts WHERE type='post' AND slug='rag-evaluation'").get();
assert(source.feature_image);
const author = db.prepare('SELECT author_id FROM posts_authors WHERE post_id=?').get(source.id);
const existing = db.prepare('SELECT id FROM tags WHERE name=?').get('#hide-title');
const tag = existing?.id ?? id();
const variants = ['default','centered','classic','inline-image','no-image','video'];
const embed = '<figure class="kg-embed-card"><iframe title="Example" src="about:blank"></iframe><figcaption>Example caption</figcaption></figure>';
const video = '<figure class="kg-video-card"><video controls></video><figcaption>Second example</figcaption></figure>';
for (const mode of process.argv.slice(2)) {
  assert(['normal','hidden','missing','locked','single','authorized'].includes(mode));
  const hidden = mode === 'hidden';
  const gated = mode === 'locked' || mode === 'authorized';
  const media = mode === 'missing' ? '' : mode === 'single' ? video : embed + video;
  const body = '<p>Opening paragraph</p>' + media + '<pre><code>' + 'print(123)'.repeat(18) + '</code></pre><table><tr><td style="min-width:1200px">' + 'x'.repeat(140) + '</td></tr></table>';
  const html = gated ? '<p>Preview</p><!--members-only--><p>PRIVATE_FIXTURE_BODY</p><video src="/protected-example.mp4"></video>' + body
    : (hidden ? '<h1>Editor heading</h1>' : '') + body;
  const urls = {};
  const drafts = [];
  try {
    if (hidden && !existing) db.prepare("INSERT INTO tags (id,name,slug,visibility,created_at) VALUES (?, '#hide-title','hash-hide-title','internal',datetime('now'))").run(tag);
    for (const name of variants) {
      const key = id();
      const row = {...source, id:key, uuid:randomUUID(), comment_id:key, slug:'alternate-'+key, status:'draft',
        published_at:null, published_by:null, lexical:null, mobiledoc:null, html, plaintext:'Example',
        title:'How Python functions capture variables and what happens when the enclosing scope changes',
        custom_template:name === 'default' ? null : 'custom-post-'+name,
        visibility:gated ? 'members' : 'public', show_title_and_feature_image:hidden ? 0 : 1,
        feature_image:mode === 'missing' ? null : source.feature_image};
      db.prepare('INSERT INTO posts ('+Object.keys(row).join(',')+') VALUES ('+Object.keys(row).map(()=>'?').join(',')+')').run(...Object.values(row));
      drafts.push(key);
      db.prepare('INSERT INTO posts_authors (id,post_id,author_id,sort_order) VALUES (?,?,?,0)').run(id(),key,author.author_id);
      db.prepare("INSERT INTO posts_meta (id,post_id,feature_image_caption,email_only) VALUES (?,?,'Cover caption',0)").run(id(),key);
      if (hidden) db.prepare('INSERT INTO posts_tags (id,post_id,tag_id,sort_order) VALUES (?,?,?,0)').run(id(),key,tag);
      urls[name] = '/p/'+row.uuid+'/?member_status='+(mode === 'authorized' ? 'free' : 'anonymous');
    }
    execFileSync(process.execPath, ['node_modules/@playwright/test/cli.js','test','tests/alternate.spec.ts','--workers=3','--max-failures=2','--output=playwright-report/alternate-'+mode], {
      stdio:'inherit', env:{...process.env, GHOST_URL:base, POST_CASE:mode, POST_URLS:JSON.stringify(urls)}
    });
  } finally {
    for (const key of drafts) {
      for (const table of ['posts_tags','posts_authors','posts_meta']) db.prepare('DELETE FROM '+table+' WHERE post_id=?').run(key);
      assert.equal(db.prepare("DELETE FROM posts WHERE id=? AND status='draft'").run(key).changes,1);
    }
    if (hidden && !existing) db.prepare("DELETE FROM tags WHERE id=? AND name='#hide-title'").run(tag);
  }
}
db.close();

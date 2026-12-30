import { test, expect } from '@playwright/test';
import { stripTypeScriptTypes } from 'node:module';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';

test('live published workshop order and navigation', async ({page, baseURL}) => {
  test.skip(baseURL !== 'http://localhost:2368');
  const db = new DatabaseSync('../../../content/data/ghost-local.db', { readOnly: true });
  const expected = db.prepare(`
    SELECT slug,title,featured FROM posts WHERE type='page' AND status='published'
    AND id IN (SELECT post_id FROM posts_tags JOIN tags ON tag_id=tags.id WHERE tags.slug='hash-course')
    ORDER BY featured DESC,updated_at DESC`).all();
  db.close();
  await page.goto('/courses/', { waitUntil: 'domcontentloaded' });
  expect(await page.locator('[data-workshop]').evaluateAll(cards => cards.map(card => ({
    slug: card.getAttribute('data-workshop'), title: card.querySelector('h3')!.textContent,
    featured: Number(!!card.querySelector('strong')), href: card.getAttribute('href')
  })))).toEqual(expected.map(row => ({ ...row, href: '/' + row.slug + '/' })));
  if (!expected.length) await expect(page.locator('.catalog-grid')).toContainText('No workshops');
  const jump = page.locator('a[href="#pathways"]');
  if (await jump.isVisible()) {
    await jump.focus();
    await page.keyboard.press('Tab');
    await expect(page.locator('[data-workshop]').first()).toBeFocused();
    await expect(page.locator(':focus')).toHaveCSS('outline-style','solid');
    await jump.press('Enter');
    await expect(page).toHaveURL(/#pathways$/);
    await page.locator('a[href="#workshops"]').press('Enter');
    await expect(page).toHaveURL(/#workshops$/);
  }
});

test('pathway validation, order, totals and plain text', async ({page}) => {
  const example = JSON.parse(readFileSync('agent/pathways-snippet.json','utf8')).nodes[0].html;
  const paths = JSON.parse(example.split('>')[1].split('<')[0]).pathways;
  const slugs = paths[2].courses;
  const script = stripTypeScriptTypes(readFileSync('assets/js/catalog.ts','utf8')) + "\ninitCatalog(document.querySelector('main'));";
  async function render(raw?: string, size = 5, missing = false) {
    const cards = Array.from({length:size}, (_,i) => {
      const slug = slugs[i] || 'extra-' + i;
      return '<a data-workshop="'+slug+'" href="/'+slug+'/"><h3>New '+slug+'</h3>' +
        (missing && !i ? '' : '<span data-days="'+[2,1,2,1,2][i]+'"></span>') + '</a>';
    });
    await page.setContent('<main class="catalog"><a hidden href="#pathways"></a>'+cards.join('')+
      '<div hidden data-config>'+(raw === undefined ? '' : '<script type="application/json" id="learning-pathways">'+raw+'</script>')+
      '</div><section hidden id="pathways"><div class="branches"></div></section></main>');
    await page.addScriptTag({type:'module',content:script+'\n document.body.dataset.ready="yes";'});
    await expect(page.locator('body')).toHaveAttribute('data-ready','yes');
    await expect(page.locator('[data-workshop]')).toHaveCount(size);
  }
  const summaries = page.locator('.branches strong');
  await render(JSON.stringify({pathways:paths}));
  await expect(summaries).toHaveText(['3 workshops · 5 days','3 workshops · 5 days','5 workshops · 8 days']);
  for (const [i,path] of paths.entries()) {
    const links = page.locator('.branches ol').nth(i).locator('a');
    expect(await links.allTextContents()).toEqual(path.courses.map((s:string) => 'New '+s));
    expect(await links.evaluateAll(nodes => nodes.map(a=>a.getAttribute('href')))).toEqual(path.courses.map((s:string)=>'/'+s+'/'));
  }
  const invalid = { title:'Gone', courses:['draft','/path','https://example.org'] };
  for (const value of [undefined,' ','{','null','[]','{"pathways":[]}',JSON.stringify({pathways:[invalid,null,{title:' '}]})]) {
    await render(value);
    await expect(page.locator('#pathways:visible, a[href="#pathways"]:visible')).toHaveCount(0);
    await expect(page.locator('main')).not.toContainText('Learning pathways —');
  }
  await render(JSON.stringify({pathways:[invalid,{title:'<b>Lab</b>',courses:['draft',slugs[1]]},
    {...paths[1],courses:[...paths[1].courses].reverse()},paths[0]]}),8,true);
  await expect(summaries).toHaveText(['1 workshop · 1 day','3 workshops','3 workshops']);
  await expect(page.locator('h4')).toHaveText(['<b>Lab</b>',paths[1].title,paths[0].title]);
  await expect(page.locator('h4 b')).toHaveCount(0);
  await expect(page.locator('ol').nth(1).locator('a').first()).toHaveText('New '+slugs[4]);
});

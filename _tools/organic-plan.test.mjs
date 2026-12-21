import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makePlan } from './organic-plan.mjs';
const base = {slug:'demo',site:'https://example.com/Landers/',pages:['pain.html','curiosity.html','benefit.html'],start:'2026-12-20'};
test('draft plan: 14 unique items, valid tracking and no approvals', () => {
  const plan=makePlan(base);
  assert.equal(plan.items.length,14);
  assert.equal(new Set(plan.items.map(i=>i.id)).size,14);
  assert.equal(plan.items.at(-1).date,'2026-12-26');
  assert.ok(plan.items.every(i=>i.status==='draft' && Object.values(i.approval).every(v=>v===false)));
  assert.equal(plan.approved_offer,false);
  assert.equal(new URL(plan.items[0].proposed_lander_url).pathname,'/Landers/demo/pain.html');
  assert.equal(new URL(plan.items[0].proposed_lander_url).searchParams.get('utm_medium'),'organic_social');
  assert.equal(new URL(plan.items[0].proposed_lander_url).searchParams.get('utm_content'),plan.items[0].id);
  assert.equal(new Set(plan.items.map(i=>i.format)).size,2);
});
test('supports real page selections, social-proof mapping, and YouTube shorts',()=>{
  const p=makePlan({...base,pages:['social-proof.html'],platform:'youtube',days:1,posts:1});
  assert.equal(p.items[0].format,'short');
  assert.equal(new URL(p.items[0].proposed_lander_url).searchParams.get('content_angle'),'socialproof');
});
test('bad inputs fail closed',()=>{
  for (const change of [{slug:'../oops'},{start:'2026-02-30'},{days:31},{posts:0},{platform:'bad'},{pages:['index.html']},{site:'http://example.com'}]) {
    assert.throws(()=>makePlan({...base,...change}));
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {campaignReport} from './campaign-report.mjs';
const campaigns=[{id:'a',slug:'domain-tools'},{id:'b',slug:'other'}];
const row=(id,campaignId,date,views,clicks,conversions,spend,revenue)=>({id,campaignId,date,views,clicks,conversions,spend,revenue});
const metrics=[
  row('1','a','2026-12-01',100,10,2,3,8),
  row('2','a','2026-12-02',200,20,3,7,12),
  row('3','b','2026-12-02',50,2,0,0,0),
  row('4','a','2026-11-30',20,1,0,1,0)
];
test('scopes and calculates from actual rows',()=>{
  const r=campaignReport({campaigns,metrics},{campaign:'domain-tools',from:'2026-12-01',to:'2026-12-02'});
  assert.equal(r.rows,2);
  assert.deepEqual(r.totals,{views:300,clicks:30,conversions:5,spend:10,revenue:20,netAfterRecordedSpend:10});
  assert.deepEqual(r.ratios,{clickRate:0.1,conversionRate:5/30,epc:20/30,cpa:2,roi:1});
});
test('all includes every campaign, no spending ratio or conversions inferred',()=>{
  const r=campaignReport({campaigns,metrics},{all:true,to:'2026-12-02'});
  assert.equal(r.rows,4);
  assert.equal(r.totals.revenue,20);
  assert.equal(campaignReport({campaigns,metrics},{campaign:'other'}).ratios.roi,null);
  assert.equal(campaignReport({campaigns,metrics},{campaign:'other'}).ratios.cpa,null);
});
test('undefined ratios and no recorded data remain null',()=>{
  const r=campaignReport({campaigns,metrics:[row('zero','a','2026-12-01',0,0,0,0,0)]},{campaign:'domain-tools'});
  assert.deepEqual(r.ratios,{clickRate:null,conversionRate:null,epc:null,cpa:null,roi:null});
  const empty=campaignReport({campaigns,metrics},{all:true,from:'2026-12-03'});
  assert.equal(empty.status,'no-recorded-data');
  assert.equal(empty.totals,null);
});
test('rejects incomplete or duplicate metrics and invalid scope or date',()=>{
  assert.throws(()=>campaignReport({campaigns,metrics:[{...metrics[0],revenue:undefined}]},{all:true}),/missing metric/);
  assert.throws(()=>campaignReport({campaigns,metrics:[metrics[0],metrics[0]]},{all:true}),/duplicate metric/);
  assert.throws(()=>campaignReport({campaigns,metrics},{campaign:'unknown'}),/not found/);
  assert.throws(()=>campaignReport({campaigns,metrics},{campaign:'domain-tools',all:true}),/exactly one/);
  assert.throws(()=>campaignReport({campaigns,metrics},{all:true,from:'2026-02-30'}),/Invalid/);
  assert.throws(()=>campaignReport({campaigns,metrics},{all:true,from:'2026-12-02',to:'2026-12-01'}),/starts after/);
});

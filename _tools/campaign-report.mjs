import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const measures = ['views','clicks','conversions','spend','revenue'];
function isDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0,10) === value;
}
function ratio(a,b) { return b === 0 ? null : a/b; }
function assert(condition,message) { if (!condition) throw new Error(message); }

export function campaignReport(workspace, {campaign, all=false, from, to} = {}) {
  assert(workspace && Array.isArray(workspace.campaigns) && Array.isArray(workspace.metrics), 'Expected a Command Center workspace JSON export with campaigns and metrics arrays.');
  assert(all !== Boolean(campaign), 'Select exactly one campaign slug (--campaign) or --all.');
  assert(!from || isDate(from), 'Invalid --from date (YYYY-MM-DD).');
  assert(!to || isDate(to), 'Invalid --to date (YYYY-MM-DD).');
  assert(!from || !to || from <= to, 'Reporting window starts after it ends.');
  const ids = new Set(), slugs = new Set();
  for (const c of workspace.campaigns) {
    assert(c && typeof c.id === 'string' && c.id && typeof c.slug === 'string' && c.slug, 'Invalid campaign ID or slug.');
    assert(!ids.has(c.id) && !slugs.has(c.slug), 'Duplicate campaign ID or slug.');
    ids.add(c.id); slugs.add(c.slug);
  }
  const selected = all ? workspace.campaigns : workspace.campaigns.filter(c=>c.slug===campaign);
  assert(all || selected.length === 1, 'Campaign slug not found in export.');
  const included = new Set(selected.map(c=>c.id));
  const totals = Object.fromEntries(measures.map(m=>[m,0]));
  let rows=0, first=null, last=null;
  const seen = new Set();
  for (const m of workspace.metrics) {
    assert(m && typeof m.id === 'string' && m.id && !seen.has(m.id), 'Invalid or duplicate metric record ID; resolve before reporting.');
    seen.add(m.id);
    assert(ids.has(m.campaignId), 'Metric has an unknown campaign ID.');
    assert(isDate(m.date), 'Metric has an invalid date.');
    for (const k of measures) assert(typeof m[k] === 'number' && Number.isFinite(m[k]) && m[k] >= 0 && (['spend','revenue'].includes(k) || Number.isSafeInteger(m[k])), 'Invalid or missing metric: '+k+'. Review the export.');
    if (!included.has(m.campaignId) || (from && m.date < from) || (to && m.date > to)) continue;
    rows++;
    if (!first || m.date < first) first=m.date;
    if (!last || m.date > last) last=m.date;
    for (const k of measures) {
      totals[k]+=m[k];
      assert(Number.isFinite(totals[k]) && (['spend','revenue'].includes(k) || Number.isSafeInteger(totals[k])), 'Metric total exceeds numeric range.');
    }
  }
  const {views,clicks,conversions,spend,revenue}=totals;
  return {
    scope: all ? 'all' : campaign,
    from:from || null, to:to || null,
    recordedFrom:first, recordedTo:last, rows, currency:'USD',
    status: rows ? 'recorded-data' : 'no-recorded-data',
    totals: rows ? {...totals,netAfterRecordedSpend:revenue-spend} : null,
    ratios: rows ? {clickRate:ratio(clicks,views),conversionRate:ratio(conversions,clicks),epc:ratio(revenue,clicks),cpa:ratio(spend,conversions),roi:ratio(revenue-spend,spend)} : null,
    note:'Ratios are fractions (multiply rate/ROI by 100 for percent). Null means undefined. Sum only non-overlapping records; revenue minus recorded spend is not full business profit. No view-to-conversion attribution or creative breakdown is inferred.'
  };
}

function parseArgs(args) {
  const [file,...rest]=args;
  assert(file && !file.startsWith('--'), 'Usage: node _tools/campaign-report.mjs <workspace.json> (--campaign <slug> | --all) [--from YYYY-MM-DD] [--to YYYY-MM-DD]');
  const options={};
  const keys={'--campaign':'campaign','--from':'from','--to':'to'};
  for (let i=0;i<rest.length;i++) {
    const key=rest[i];
    if (key==='--all') { assert(!options.all,'Duplicate --all.'); options.all=true; continue; }
    assert(Object.hasOwn(keys,key), 'Unknown option: '+key);
    assert(!Object.hasOwn(options,keys[key]) && rest[i+1] && !rest[i+1].startsWith('--'), 'Missing or duplicate option: '+key);
    options[keys[key]]=rest[++i];
  }
  return {file,options};
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  try {
    const {file,options}=parseArgs(process.argv.slice(2));
    const workspace=JSON.parse(readFileSync(file,'utf8'));
    console.log(JSON.stringify(campaignReport(workspace,options),null,2));
  } catch (error) {
    console.error('Report not generated: '+error.message);
    process.exitCode=1;
  }
}

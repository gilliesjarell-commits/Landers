#!/usr/bin/env node
// Offline planner: no API calls, ads, publishing, or paid generation.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const ANGLES = ['pain','curiosity','social-proof','fear','benefit'];
const platforms = ['instagram','facebook','tiktok','youtube'];
const formatByPlatform = { instagram: ['reel','carousel'], facebook: ['reel','carousel'], tiktok: ['reel'], youtube: ['short'] };
export function makePlan({ slug, site, pages, start, days = 7, posts = 2, platform = 'instagram' }) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw Error('Use a lowercase campaign slug.');
  if (!platforms.includes(platform)) throw Error('Choose instagram, facebook, tiktok or youtube.');
  if (!Number.isInteger(days) || days < 1 || days > 30 || !Number.isInteger(posts) || posts < 1 || posts > 3) throw Error('Use 1-30 days and 1-3 posts per day.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start)) throw Error('Start date must be YYYY-MM-DD.');
  const startDate = new Date(start + 'T00:00:00Z');
  if (Number.isNaN(+startDate) || startDate.toISOString().slice(0, 10) !== start) throw Error('Invalid start date.');
  const home = new URL(site);
  if (home.protocol !== 'https:' || home.username || home.password || home.search || home.hash) throw Error('Site URL must be a plain HTTPS base URL.');
  if (!home.pathname.endsWith('/')) home.pathname += '/';
  const angles = ANGLES.filter(a => pages.includes(a + '.html'));
  if (!angles.length) throw Error('No existing angle pages found. Build the offer first.');
  const formats = formatByPlatform[platform];
  const items = [];
  for (let d = 0; d < days; d++) {
    const date = new Date(+startDate + d * 86400000).toISOString().slice(0,10);
    for (let p = 0; p < posts; p++) {
      const i = items.length, angle = angles[i % angles.length], format = formats[(i + Math.floor(i / angles.length)) % formats.length];
      const id = [slug, platform, date, p+1].join('-');
      const url = new URL(slug + '/' + angle + '.html', home);
      url.searchParams.set('utm_source', platform);
      url.searchParams.set('utm_medium', 'organic_social');
      url.searchParams.set('utm_campaign', slug);
      url.searchParams.set('utm_content', id);
      url.searchParams.set('content_angle', angle === 'social-proof' ? 'socialproof' : angle);
      items.push({ id, date, platform, format, angle, status: 'draft', hook: '', script_or_slides: [],
        caption: '', cta: '', sources: [], visual_prompts: [], proposed_lander_url: url.href,
        tracking_note: 'Only use after the affiliate network permits this traffic source; test downstream attribution separately.',
        approval: { claims_reviewed: false, traffic_allowed: false, link_verified: false, affiliate_disclosure: false, creative_approved: false, user_approved: false }
      });
    }
  }
  return { version: 1, campaign: slug, start, platform, status: 'draft', time_zone: 'America/New_York',
    publication: 'manual approval required', approved_offer: false,
    note: 'No social posts, API calls, redirects or ads are created by this planner.', items };
}

async function main() {
  const [slug, ...args] = process.argv.slice(2);
  if (!slug || slug === '--help') {
    console.log('Usage: node _tools/organic-plan.mjs <existing-slug> --start YYYY-MM-DD [--days 7] [--posts 2] [--platform instagram]');
    return;
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw Error('Invalid slug.');
  const opts = {};
  for (let n = 0; n < args.length; n += 2) {
    const flag = args[n], value = args[n+1];
    if (!['--start','--days','--posts','--platform'].includes(flag) || !value || flag in opts) throw Error('Invalid/duplicate option: ' + flag);
    opts[flag] = value;
  }
  const config = await readFile(join(root,'CLAUDE.md'),'utf8');
  const site = config.match(/\*\*Site URL:\*\*\s*`(https:\/\/[^\s`]+)`/)?.[1];
  if (!site) throw Error('Configure Site URL in CLAUDE.md first.');
  const pages = await readdir(join(root,slug));
  const plan = makePlan({slug, site,pages,start:opts['--start'],days:Number(opts['--days'] ?? 7),posts:Number(opts['--posts'] ?? 2),platform:opts['--platform'] ?? 'instagram'});
  const dir = join(root,'.organic-local',slug);
  await mkdir(dir,{recursive:true});
  const file = join(dir, plan.platform + '-' + plan.start + '.json');
  await writeFile(file,JSON.stringify(plan,null,2)+'\n',{flag:'wx'});
  console.log('Draft only: ' + file + ' (' + plan.items.length + ' items). No publishing or charges.');
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch(e => { console.error(e.message); process.exitCode=1; });
}

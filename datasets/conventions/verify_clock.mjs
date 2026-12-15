// Re-computes the two clock-time settings for each of the 20 cases in cases.csv with the open-source lunar-javascript library (6tail, MIT).
//   npm install lunar-javascript@1.7.8
//   node verify_clock.mjs            (run in this folder, or pass the path to cases.csv)
// late_zi = keep_day is lunar-javascript's sect 2, late_zi = next_day is sect 1. `clock_time` is used as it stands.
import { readFileSync } from 'node:fs';
import pkg from 'lunar-javascript';
const { Solar } = pkg;

const file = process.argv[2] ?? new URL('./cases.csv', import.meta.url);
const [head, ...lines] = readFileSync(file, 'utf8').trim().split('\n');
const col = Object.fromEntries(head.split(',').map((name, i) => [name, i]));
const tally = { keep_day: [0, 0], next_day: [0, 0] };

for (const line of lines) {
  const r = line.split(',');
  if (r[col.hour_from] !== 'clock') continue;
  const [y, mo, d] = r[col.date].split('-').map(Number);
  const [h, mi] = r[col.clock_time].split(':').map(Number);
  const ec = Solar.fromYmdHms(y, mo, d, h, mi, 0).getLunar().getEightChar();
  ec.setSect(r[col.late_zi] === 'keep_day' ? 2 : 1);
  const got = [ec.getYear(), ec.getMonth(), ec.getDay(), ec.getTime()].join(' ');
  const want = [r[col.year], r[col.month], r[col.day], r[col.hour]].join(' ');
  const t = tally[r[col.late_zi]]; t[1]++;
  if (got === want) t[0]++; else console.log(`differs  ${r[col.id]} ${r[col.late_zi]}: lunar-javascript ${got} | file ${want}`);
}
for (const [rule, [same, all]] of Object.entries(tally)) console.log(`clock + ${rule}: ${same} of ${all} rows the same`);
if (Object.values(tally).some(([same, all]) => same !== all || all !== 20)) process.exit(1); // the file holds 20 cases per rule

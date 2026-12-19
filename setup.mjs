import { existsSync, mkdirSync, readFileSync, writeFileSync, renameSync } from 'node:fs';
import { dirname } from 'node:path';

const [, , name, id] = process.argv;
if (!name || !/^[a-zA-Z0-9][a-zA-Z0-9 ._-]{0,59}$/.test(name) ||
    !/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(id ?? '') ||
    id === 'com.example.starter') {
  throw Error('Use npm run setup -- "My App" com.company.myapp with a new lowercase ID.');
}
const java = 'android/app/src/main/java/';
const activity = java + 'com/example/starter/MainActivity.java';
const target = java + id.replaceAll('.', '/') + '/MainActivity.java';
if (!existsSync(activity) || existsSync(target)) throw Error('Run setup once on a fresh clone.');
const edits = [
  'capacitor.config.ts', 'android/app/build.gradle',
  'android/app/src/main/res/values/strings.xml', activity, 'src/index.html', 'src/app/app.html'
].map(file => {
  const source = readFileSync(file, 'utf8');
  const result = source.replaceAll('com.example.starter', id).replaceAll(/\bStarter\b/g, name);
  if (source === result) throw Error('Check template file ' + file);
  return [file, result];
});
mkdirSync(dirname(target), {recursive:true});
for (const [file, result] of edits) writeFileSync(file, result);
renameSync(activity, target);
console.log('Configured ' + name + ' (' + id + '). Run npm run android.');

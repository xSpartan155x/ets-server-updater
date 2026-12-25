// electron-builder hook (afterAllArtifactBuild): publishes update.json with the release.
// The app reads it from the latest release: versions older than `minimum` must update.
const path = require('path');
const { version } = require('../package.json');
const { minimum, note } = require('../update.json');

module.exports = () => {
  const number = (value) => value.split('.').reduce((sum, part) => sum * 1e4 + Number(part), 0);
  if (!/^\d+\.\d+\.\d+$/.test(minimum) || number(minimum) > number(version)) throw new Error(`update.json: minimum ${minimum} is not valid for version ${version}`);
  if (!note?.it || !note?.en) throw new Error('update.json: the note is needed in Italian and English');
  return [path.join(__dirname, '..', 'update.json')];
};

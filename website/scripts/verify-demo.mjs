import {readFileSync} from 'node:fs';

const source = new URL('../static/video/taskmate-demo.mp4', import.meta.url);
const output = new URL('../build/video/taskmate-demo.mp4', import.meta.url);
const video = readFileSync(output);

if (video.subarray(4, 8).toString('ascii') !== 'ftyp') {
  throw new Error('The built demo is not an MP4. Run git lfs pull and rebuild.');
}

if (!video.equals(readFileSync(source))) {
  throw new Error('The built demo does not match the source MP4.');
}

console.log(`Built demo matches the source MP4 (${video.length} bytes).`);

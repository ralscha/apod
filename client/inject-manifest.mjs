import { injectManifest } from 'workbox-build';
import config from './workbox-config.js';

const { count, size, warnings } = await injectManifest(config);
for (const warning of warnings) {
  console.warn(warning);
}
console.log(`Precached ${count} URLs (${size} bytes).`);

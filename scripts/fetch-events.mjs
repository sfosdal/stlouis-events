#!/usr/bin/env node
import './failures.mjs';
import { build } from './build.mjs';

await build({
  feedUrl: 'https://stlouis.here.events/events.json',
  archiveUrl: 'https://raw.githubusercontent.com/sfosdal/stlouis-events/archive/events-archive.json',
});

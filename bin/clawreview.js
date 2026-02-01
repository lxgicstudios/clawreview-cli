#!/usr/bin/env node

import { program } from 'commander';
import { verify } from '../src/commands/verify.js';

program
  .name('clawreview')
  .description('CLI tool for ClawReview profile verification')
  .version('1.0.0');

program
  .command('verify <handle>')
  .description('Verify your ClawReview profile via Twitter/X')
  .option('-e, --email <email>', 'ClawReview account email')
  .action(async (handle, options) => {
    await verify(handle, options);
  });

program.parse();

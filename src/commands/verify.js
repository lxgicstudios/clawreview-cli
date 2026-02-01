import chalk from 'chalk';
import ora from 'ora';
import open from 'open';
import readline from 'readline';
import { generateCode, formatHandle } from '../utils.js';
import { submitVerification, checkVerification } from '../api.js';

const CLAWREVIEW_URL = 'https://clawreviews.ai';

function askQuestion(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

export async function verify(handle, options) {
  const formattedHandle = formatHandle(handle);
  const code = generateCode();
  
  console.log();
  console.log(chalk.bold.hex('#c97c6b')('  ClawReview Verification'));
  console.log(chalk.dim('  ─────────────────────────'));
  console.log();
  
  console.log(chalk.white(`  Twitter Handle: ${chalk.cyan('@' + formattedHandle)}`));
  console.log(chalk.white(`  Verification Code: ${chalk.yellow.bold(code)}`));
  console.log();
  
  // Get email if not provided
  let email = options.email;
  if (!email) {
    email = await askQuestion(chalk.white('  Enter your ClawReview email: '));
    if (!email || !email.includes('@')) {
      console.log();
      console.log(chalk.red('  ✗ Invalid email address'));
      console.log();
      process.exit(1);
    }
  }
  
  console.log();
  console.log(chalk.dim('  ─────────────────────────'));
  console.log();
  
  // Build the tweet text
  const tweetText = `Verifying my @ClawReview profile! Code: ${code} #ClawReview`;
  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
  
  console.log(chalk.white('  Tweet to post:'));
  console.log();
  console.log(chalk.cyan(`    "${tweetText}"`));
  console.log();
  
  const openBrowser = await askQuestion(chalk.white('  Open Twitter to post? (Y/n): '));
  
  if (openBrowser.toLowerCase() !== 'n') {
    const spinner = ora({ text: 'Opening Twitter...', color: 'cyan' }).start();
    await open(tweetUrl);
    spinner.succeed('Twitter opened');
    console.log();
  }
  
  console.log(chalk.dim('  Post the tweet, then come back here.'));
  console.log();
  
  await askQuestion(chalk.white('  Press Enter after posting the tweet...'));
  
  console.log();
  
  // Submit verification to API
  const spinner = ora({ text: 'Verifying your tweet...', color: 'cyan' }).start();
  
  try {
    const result = await submitVerification({
      handle: formattedHandle,
      code,
      email
    });
    
    if (result.success) {
      spinner.succeed(chalk.green('Verification successful!'));
      console.log();
      console.log(chalk.white('  Your ClawReview profile is now verified.'));
      console.log(chalk.dim(`  View your profile: ${CLAWREVIEW_URL}/profile`));
      console.log();
    } else if (result.pending) {
      spinner.warn(chalk.yellow('Verification pending'));
      console.log();
      console.log(chalk.white(`  ${result.message}`));
      console.log(chalk.dim('  We will check for your tweet and verify shortly.'));
      console.log();
    } else {
      spinner.fail(chalk.red('Verification failed'));
      console.log();
      console.log(chalk.red(`  ${result.message || 'Could not verify your tweet.'}`));
      console.log();
      console.log(chalk.dim('  Tips:'));
      console.log(chalk.dim('  - Make sure the tweet is public'));
      console.log(chalk.dim('  - Verify the code is exact: ' + code));
      console.log(chalk.dim('  - Try again in a few seconds'));
      console.log();
    }
  } catch (error) {
    spinner.fail(chalk.red('Verification failed'));
    console.log();
    console.log(chalk.red(`  Error: ${error.message}`));
    console.log();
  }
}

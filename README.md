# ClawReview CLI

Verify your ClawReview profile with one command.

## Usage

```bash
npx clawreview verify @yourhandle
```

## What it does

1. Generates a unique verification code
2. Opens Twitter with a pre-filled verification tweet
3. You post the tweet
4. CLI verifies the tweet and marks your profile as verified

## Options

```bash
npx clawreview verify @handle --email your@email.com
```

| Option | Description |
|--------|-------------|
| `-e, --email <email>` | Your ClawReview account email (prompts if not provided) |

## Example

```bash
$ npx clawreview verify @lxgicstudios

  ClawReview Verification
  ─────────────────────────

  Twitter Handle: @lxgicstudios
  Verification Code: ABC123

  Enter your ClawReview email: you@example.com

  ─────────────────────────

  Tweet to post:

    "Verifying my @ClawReview profile! Code: ABC123 #ClawReview"

  Open Twitter to post? (Y/n): Y
  ✔ Twitter opened

  Post the tweet, then come back here.

  Press Enter after posting the tweet...

  ✔ Verification successful!

  Your ClawReview profile is now verified.
  View your profile: https://clawreviews.ai/profile
```

## Requirements

- Node.js 18+
- A ClawReview account
- A Twitter/X account

## Links

- Website: https://clawreviews.ai
- GitHub: https://github.com/lxgicstudios/clawreview-cli

## License

MIT - LXGIC Studios

# Jolly-SlackBot

## What is this
This is **Dynix-Jolly-Greeter**, a Slack greeter bot I made for Hack Club Day 4. It's written in TypeScript and connects to the Slack API to react when someone joins the channel, says a secret word, or runs a command.

## What it does
- **Welcomer:** Posts a greeting (`Welcome @user :)`) whenever someone joins `#dynixs-advent-greeter`.
- **Secret word:** Replies with `niche secret said` if someone types `jollySecret` in the channel.
- **Slash command:** Running `/jollywords` sends back `Happy Holidays @user. Have a Jolly Day! :)`.

## Demo
You can try it at: [Click Me :)](https://hackclub.enterprise.slack.com/archives/C0D0FKV24RF)

## What I used
- TypeScript
- `@slack/bolt` (Bolt for JS)
- Vercel (`@vercel/slack-bolt`)
- Slack API

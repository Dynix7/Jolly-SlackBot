import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const signingSecret = process.env.SLACK_SIGNING_SECRET ?? "";
const token = process.env.SLACK_BOT_TOKEN ?? "";

const app = new App({
    signingSecret,
    token,
    receiver,
    deferInitialization: true,
});

    app.event("member_joined_channel", async ({ event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome <@${event.user}> :)`);
        }
    });

    app.message("jollySecret", async ({ message, say }) => {
        if (message.channel === process.env.CHANNEL_ID) {
            await say("niche secret said");
        }
    });

    app.command("/jollywords", async ({ command, ack, respond}) => {
        await ack();
        if (command.channel_id === process.env.CHANNEL_ID) {
            await respond(`Happy Holidays <@${command.user_id}>. Have a Jolly Day! :)`)
        }
    });

export default { fetch: receiver.fetch };
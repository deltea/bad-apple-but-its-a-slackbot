import { App } from "@slack/bolt";
import fs from "fs";

// bad apple has a 4:3 aspect ratio
// slack block limit is 3001 characters
const height = 40;

// needs to be higher than 1 to aviod rate limiting
const interval = 1.5;

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN
});

// wait for an amount of milliseconds
function sleep(time) {
  return new Promise((resolve) => setTimeout(resolve, time));
}

app.message("bad apple", async ({ say }) => {
  app.logger.info("starting bad apple...");

  const file = fs.readFileSync("frames.txt", "utf-8");
  const lines = file.split("\n");

  const startIndex = height * 15 * 125;
  const intervalMs = interval * 1000;
  const startTime = Date.now();

  let frameIndex = 0;
  const startMessage = await say("starting bad apple...");

  for (let i = startIndex; i < lines.length; i += height, frameIndex++) {
    const frame = lines.slice(i, i + height).join("\n");
    if (!frame.trim()) continue;

    const targetTime = startTime + frameIndex * intervalMs;
    const waitTime = targetTime - Date.now();
    if (waitTime > 0) await sleep(waitTime);

    await app.client.chat.update({
      channel: startMessage.channel,
      ts: startMessage.ts,
      text: `bad apple frame ${frameIndex + 1}`,
      blocks: [{
        type: "section",
        text: {
          type: "mrkdwn",
          text: `\`\`\`\n${frame}\n\`\`\``
        }
      }]
    });
  }

  await app.client.chat.update({
    channel: startMessage.channel,
    ts: startMessage.ts,
    text: "done reading all frames!"
  });
});

(async () => {
  await app.start(process.env.PORT || 3000);
  app.logger.info("app is running!");
})();

const fs = require("fs-extra");
const request = require("request");
const path = require("path");

const effects = ["avatar_angry", "avatar_laugh", "avatar_cry", "fire", "avatar_love"];

module.exports = {
  config: {
    name: "owner",
    version: "1.3.0",
    author: "亗•𝘔𝘈𝘔𝘜𝘕✿᭄",
    role: 0,
    shortDescription: "Owner information with image",
    category: "Information",
    guide: {
      en: "owner"
    }
  },

  onStart: async function ({ api, event }) {
    const ownerText =
`┌───────────────⭓
│ 𝗢𝗪𝗡𝗘𝗥 𝗗𝗘𝗧𝗔𝗜𝗟𝗦
├───────────────
│ 👤𝐍𝐚𝐦𝐞 : 𝐌𝐃 𝐇𝐀𝐌𝐈𝐌
│ 🚹 𝐆𝐞𝐧𝐝𝐞𝐫 : 𝐌𝐚𝐥𝐞
│ ❤️ 𝐑𝐞𝐥𝐚𝐭𝐢𝐨𝐧 : 𝐈𝐧 𝐀 𝐎𝐫𝐠𝐢𝐧𝐚𝐥 𝐏𝐮𝐫𝐞 𝐒𝐢𝐧𝐠𝐞𝐥
│ 🎂 𝐀𝐠𝐞 : 𝟏𝟖+
│ 🕌 𝐑𝐞𝐥𝐢𝐠𝐢𝐨𝐧 : 𝐈𝐬𝐥𝐚𝐦
│ 🎓 𝐄𝐝𝐮𝐜𝐚𝐭𝐢𝐨𝐧 : 𝐒𝐢𝐧𝐠𝐞𝐥 𝐏𝐚𝐬𝐬 (𝟐𝟎𝟐𝟔)
│ 🏡 𝐀𝐝𝐝𝐫𝐞𝐬𝐬 : 𝐍𝐨𝐚𝐤𝐡𝐚𝐥𝐢 . 𝐁𝐚𝐧𝐠𝐥𝐚𝐝𝐞𝐬𝐡
└───────────────⭓

┌───────────────⭓
│ 𝗖𝗢𝗡𝗧𝗔𝗖𝗧 𝗟𝗜𝗡𝗞𝗦
├───────────────
│ 📘 𝗙𝗮𝗰𝗲𝗯𝗼𝗼𝗸:
│ https://fb.com/61590558624840
│ 💬 𝗪𝗵𝗮𝘁𝘀𝗔𝗽𝗽:
│ https://wa.me/𝐬𝐢𝐦 𝐧𝐚𝐢 🙎‍♂️
└───────────────⭓`;

    const cacheDir = path.join(__dirname, "cache");
    const imgPath = path.join(cacheDir, "owner.gif");

    if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir);

    const imgLink = "https://i.imgur.com/Va5BiK3.gif";
    const effect = effects[Math.floor(Math.random() * effects.length)];

    const send = () => {
      const payloadWithEffect = {
        body: ownerText,
        attachment: fs.createReadStream(imgPath),
        effect
      };

      api.sendMessage(
        payloadWithEffect,
        event.threadID,
        (err) => {
          if (err) {
            api.sendMessage(
              {
                body: ownerText,
                attachment: fs.createReadStream(imgPath)
              },
              event.threadID,
              () => {
                if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
              },
              event.messageID
            );
            return;
          }

          if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
        },
        event.messageID
      );
    };

    request(encodeURI(imgLink))
      .pipe(fs.createWriteStream(imgPath))
      .on("close", send);
  }
};

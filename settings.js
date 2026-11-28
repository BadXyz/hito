import fs from "fs";
import chalk from "chalk";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);

/*
 * Create By Naze
 * Follow https://github.com/nazedev
 * Whatsapp : https://whatsapp.com/channel/0029VaWOkNm7DAWtkvkJBK43
 */

//───────────────< GLOBAL SETTINGS >───────────────\\

global.owner = ["6283116384824"]; // ['628','628'] 2 owner atau lebih
global.author = "©ᴇʀʜᴀɴᴛ";
global.botname = "Aether";
global.packname = "Sticker Maker";
global.aapaa = "120363421733689951@g.us";
global.oopoo = "120363399596819600@g.us";
global.timezone = "Asia/Jakarta"; // Ganti pakai command .settimezone
global.locale = "en"; // Ganti pakai command .setlocale
global.listprefix = ["+", "!", "."];
global.defaultAdminKey = crypto.randomBytes(32).toString("hex");

global.pairing_code = true;
global.number_bot = "6283116384824"; // Kalo pake panel bisa masukin nomer di sini, jika belum ambil session. Format : '628xx'

global.dns_use = "custom"; // custom / default
global.database = {
	path: "nazedev", // url mongodb / mysql / postgres / folder name local session 'nazedev'
	options: {
		store: true, // jika true ikut path yang diatas. jika false, otomatis local. jika { path: 'url_or_name.json' } menjadi terpisah
		database: true, // jika true ikut path yang diatas. jika false, otomatis local. jika { path: 'url_or_name.json' } menjadi terpisah
	},
};

global.fake = {
	anonim: "https://telegra.ph/file/95670d63378f7f4210f03.png",
	thumbnailUrl: "https://telegra.ph/file/fe4843a1261fc414542c4.jpg",
	thumbnail: fs.readFileSync("./src/media/hitori.jpeg"),
	thumbnail2: fs.readFileSync("./src/media/hitori.jpg"),
	docs: fs.readFileSync("./src/media/fake.pdf"),
	listfakedocs: ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "application/vnd.openxmlformats-officedocument.presentationml.presentation", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/pdf"],
};

global.my = {
	yt: "https://youtube.com",
	gh: "https://github.com/BadXyz",
	gc: "https://chat.whatsapp.com/DYIerOsNJTHLhBOouWNLSu",
	ch: "120363250409960161@newsletter",
};

global.limit = {
	free: 20,
	premium: 999,
	vip: 900,
};

global.money = {
	free: 10000,
	premium: 1000000,
	vip: 10000000,
};

global.mess = {
	key: "Apikey mu telah habis silahkan kunjungi\nhttps://naze.biz.id",
	owner: "Perintah ini hanya dapat digunakan oleh _*Owner Bot*_!",
    prem: "Perintah ini hanya untuk member _*Premium*_ !",
    group: "Perintah ini hanya dapat digunakan di grup!",
    private: "Perintah ini hanya dapat digunakan di Chat Pribadi!",
    admin: "Perintah ini hanya untuk *Admin* grup!",
    botAdmin: "Jadikan bot sebagai *Admin* untuk menggunakan perintah ini!",
    onWa: "Nomor tersebut tidak terdaftar di WhatsApp!",
    quoted: "Reply pesannya!",
	limit: "Limit anda telah habis!",
	text: "Masukkan teksnya!",
	media: "Kirim medianya!",
	wait: "Sedang diproses...",
	fail: "Gagal!",
	error: "Error!",
	done: "Done!",
	goks: "..."
};

global.APIs = {
	naze: "https://naze.dev/api/v1",
	neosantara: "https://api.neosantara.xyz/v1",
};
global.APIKeys = {
	"https://naze.dev/api/v1": "nz-9e998c1d71",
	"https://api.neosantara.xyz/v1": "nsk_c74ad8b4ec564b1ab883bc8f1d49e5d3",
};

// Lainnya
global.jadwalSholat = {
	Subuh: "04:30",
	Dzuhur: "12:06",
	Ashar: "15:21",
	Maghrib: "18:08",
	Isya: "19:00",
};

global.listv = ["•", "●", "■", "✿", "▲", "➩", "➢", "➣", "➤", "✦", "✧", "△", "❀", "○", "□", "♤", "♡", "◇", "♧", "々", "〆"];
global.badWords = ["dongo", "konsol"]; // input kata-kata toxic yg lain. ex: ['dongo','dongonya']
global.chatLength = 1000;

fs.watchFile(__filename, async () => {
	fs.unwatchFile(__filename);
	console.log(chalk.yellowBright(`[UPDATE] ${__filename}`));
	await import(`${import.meta.url}?update=${Date.now()}`);
});

import { period } from "./game";
import type { Expression } from "@/types/game";

type Reply = { text: string; expression: Expression; topic: string };
type Rule = { keys: string[]; topic: string; expression: Expression; replies: string[] };

const rules: Rule[] = [
  {keys:["おはよう"],topic:"greeting",expression:"smile",replies:["おはよう！きょうも いっしょだね♪","おはよう〜！よく眠れた？"]},
  {keys:["おやすみ"],topic:"sleep",expression:"sleepy",replies:["おやすみ。いい夢みようね…","ぼくも巣箱で まるくなるね。おやすみ〜"]},
  {keys:["ただいま"],topic:"home",expression:"joy",replies:["おかえり！待ってたよ〜！","おかえりなさい！会えてうれしいな♪"]},
  {keys:["疲れた","つかれた"],topic:"tired",expression:"blush",replies:["おつかれさま。ここで ゆっくりしてね","がんばったんだね。ぼくが そばにいるよ"]},
  {keys:["悲しい","かなしい"],topic:"sad",expression:"blush",replies:["そっか…。ぼく、となりにいてもいい？","よしよし。話したくなったら聞くよ"]},
  {keys:["嬉しい","うれしい"],topic:"happy",expression:"joy",replies:["わあ！ぼくも うれしくなっちゃった！","うれしいこと、いっしょに大事にしよう♪"]},
  {keys:["かわいい"],topic:"cute",expression:"blush",replies:["えへへ…ほっぺが あつくなっちゃう","ほんと？もっと かわいくなるね！"]},
  {keys:["ごはん"],topic:"food",expression:"hungry",replies:["ごはんの音がした？下のボタンから選べるよ！","きょうは何を食べようかな〜"]},
  {keys:["水","おみず"],topic:"water",expression:"normal",replies:["お水は だいじだね。いつもありがとう！","ごくごくしたら 元気いっぱいだよ"]},
  {keys:["遊ぼう","あそぼう"],topic:"play",expression:"joy",replies:["遊ぼう！回し車とボール、どっちにする？","わーい！おもちゃボタンを見てみよう！"]},
  {keys:["なでる","なでて"],topic:"pet",expression:"blush",replies:["やさしく なでなで、うれしいな","えへへ。なでるボタンも押してみて♪"]},
  {keys:["名前","なまえ"],topic:"name",expression:"smile",replies:["ぼくの名前、気に入ってるよ！つけてくれてありがとう","名前を呼んでもらえると うれしいな"]},
  {keys:["好き","すき"],topic:"love",expression:"joy",replies:["ぼくも だいすき！ずっと仲良しだよ","きゅん！ぼくのハートが ぽかぽかだよ"]},
  {keys:["嫌い","きらい"],topic:"dislike",expression:"surprised",replies:["そっか。好きなものの話も いつか聞かせてね","だいじょうぶ。いろんな気持ちがあるよね"]}
];

const small = ["うんうん。もっと聞かせて？","そうなんだ！きみのお話、好きだよ","いま、ほっぺに ひまわりの種を入れてたよ","きみと話すと こころがぽかぽかするね","今日はどんなことがあったの？","ぼくなら、小さな幸せを探しにいくよ♪"];

export function replyTo(input: string, recent: string[], name: string): Reply {
  const rule = rules.find((item) => item.keys.some((key) => input.includes(key)));
  const options = rule?.replies ?? small;
  const unused = options.filter((text) => !recent.slice(-4).includes(text));
  const notLast = options.filter((text) => text !== recent.at(-1));
  const candidates = unused.length ? unused : notLast.length ? notLast : options;
  const text = candidates[Math.floor(Math.random() * candidates.length)].replace("ぼくの名前", `${name}って名前`);
  return { text, expression: rule?.expression ?? "normal", topic: rule?.topic ?? "chat" };
}

export function timeGreeting() {
  const value = period();
  return value === "朝" ? "おはよう！朝の空気、気持ちいいね"
    : value === "昼" ? "こんにちは！おひさま ぽかぽかだね"
    : value === "夕方" ? "夕焼け、ひまわり色だね"
    : value === "夜" ? "こんばんは。今日もおつかれさま"
    : "まだ起きてたんだね。いっしょに のんびりしよう";
}

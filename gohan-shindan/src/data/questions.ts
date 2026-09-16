/**
 * ===================================================
 * questions.ts — ごはんタイプ診断 質問データ（全20問）
 * ===================================================
 *
 * 【設計方針】
 * ・スマートフォンで約3秒程度で回答できる文章量
 * ・読んだ瞬間に日常の場面を想像しやすい質問
 * ・難しい言葉、抽象的な表現をできるだけ使わない
 * ・「良い／悪い」が生まれにくい2択にする
 * ・「こうありたい」ではなく普段の行動を答えやすくする
 * ・4つの軸を5問ずつ測定する
 * ・A/Bの表示位置と性格傾向が固定されないよう方向を混ぜる
 *
 * 【軸】
 * E_I = 関わり方
 * S_N = 捉え方
 * T_F = 決め方
 * J_P = 進め方
 *
 * 【aIsFirst】
 * true:
 *   optionA → E / S / T / J
 *   optionB → I / N / F / P
 *
 * false:
 *   optionA → I / N / F / P
 *   optionB → E / S / T / J
 */

export type AxisId = 'E_I' | 'S_N' | 'T_F' | 'J_P'

export type Question = {
  id: number
  axis: AxisId
  text: string
  optionA: string
  optionB: string
  aIsFirst: boolean
}

export const questions: Question[] = [

  // ==================================================
  // 1周目
  // ==================================================

  {
    id: 1,
    axis: 'E_I',
    text: '疲れた日の気分転換は？',
    optionA: '誰かと話したい',
    optionB: '一人でゆっくりしたい',
    aIsFirst: true,
  },

  {
    id: 2,
    axis: 'S_N',
    text: '人の話で覚えていることが多いのは？',
    optionA: '話全体の意味や印象',
    optionB: '具体的な言葉や出来事',
    aIsFirst: false,
  },

  {
    id: 3,
    axis: 'T_F',
    text: '友達から悩み相談。まずは？',
    optionA: 'どうしたらいいか一緒に考える',
    optionB: 'まず話をじっくり聞く',
    aIsFirst: true,
  },

  {
    id: 4,
    axis: 'J_P',
    text: '旅行するなら？',
    optionA: 'その日の気分でも決めたい',
    optionB: '行く場所はある程度決めておきたい',
    aIsFirst: false,
  },


  // ==================================================
  // 2周目
  // ==================================================

  {
    id: 5,
    axis: 'E_I',
    text: 'グループチャットが盛り上がってる！どうする？',
    optionA: '流れを読みながら返信のタイミングを待つ',
    optionB: '思いついたらすぐ会話に混ざる',
    aIsFirst: false,
  },

  {
    id: 6,
    axis: 'S_N',
    text: '道順を教えてもらうなら？',
    optionA: '曲がり角や目印を具体的に知りたい',
    optionB: '全体の位置関係や方向を知りたい',
    aIsFirst: true,
  },

  {
    id: 7,
    axis: 'T_F',
    text: 'グループで意見が分かれたときは？',
    optionA: 'みんなの気持ちや納得感を大切にする',
    optionB: '目的に合っているかを基準に考える',
    aIsFirst: false,
  },

  {
    id: 8,
    axis: 'J_P',
    text: '今日やることがたくさん。どうする？',
    optionA: '順番を決めてから始める',
    optionB: 'できそうなものから始める',
    aIsFirst: true,
  },


  // ==================================================
  // 3周目
  // ==================================================

  {
    id: 9,
    axis: 'E_I',
    text: '考えがまとまらないときは？',
    optionA: '一人で考えてから話す',
    optionB: '誰かと話しながら考える',
    aIsFirst: false,
  },

  {
    id: 10,
    axis: 'S_N',
    text: '友達の話がちょっと長い。頭の中では？',
    optionA: '「で、実際に何があったの？」',
    optionB: '「つまり、こういう話かな？」',
    aIsFirst: true,
  },

  {
    id: 11,
    axis: 'T_F',
    text: '友達が転職するか迷っていたら？',
    optionA: '本人がどうしたいのか一緒に考える',
    optionB: '条件やメリット・デメリットを一緒に考える',
    aIsFirst: false,
  },

  {
    id: 12,
    axis: 'J_P',
    text: '楽しみにしていた予定が急にキャンセル。次の一手は？',
    optionA: '「空いた時間もラッキー！」と気分で動く',
    optionB: '「じゃあこれをしよう！」と別プランを決める',
    aIsFirst: false,
  },


  // ==================================================
  // 4周目
  // ==================================================

  {
    id: 13,
    axis: 'E_I',
    text: '人が集まる場では？',
    optionA: 'いろんな人と話して回りたい',
    optionB: '気の合う少人数でゆっくり話したい',
    aIsFirst: true,
  },

  {
    id: 14,
    axis: 'S_N',
    text: '何かを説明するときは？',
    optionA: 'たとえ話やイメージで伝える',
    optionB: '事実や手順を具体的に伝える',
    aIsFirst: false,
  },

  {
    id: 15,
    axis: 'T_F',
    text: '友達と意見が真っ二つ！まず何する？',
    optionA: '「事実と理由を整理しよう」',
    optionB: '「お互いの気持ちを聞こう」',
    aIsFirst: true,
  },

  {
    id: 16,
    axis: 'J_P',
    text: '締切は1週間後。どう進める？',
    optionA: 'そのときの状況を見ながら進める',
    optionB: '早めに進めておきたい',
    aIsFirst: false,
  },


  // ==================================================
  // 5周目
  // ==================================================

  {
    id: 17,
    axis: 'E_I',
    text: '初対面の人との会話、気づけば？',
    optionA: '相手の話を聞いていることが多い',
    optionB: '自分から話題を広げていることが多い',
    aIsFirst: false,
  },

  {
    id: 18,
    axis: 'S_N',
    text: '新しい企画を聞いたとき、気になるのは？',
    optionA: '「具体的に何をするの？」',
    optionB: '「これからどうなりそう？」',
    aIsFirst: true,
  },

  {
    id: 19,
    axis: 'T_F',
    text: 'ルール通りだと困る人がいたら？',
    optionA: 'その人の事情も考えたい',
    optionB: '基本は同じルールで考える',
    aIsFirst: false,
  },

  {
    id: 20,
    axis: 'J_P',
    text: '何も予定がない休日は？',
    optionA: '何をするか決めたい',
    optionB: '気分のまま過ごしたい',
    aIsFirst: true,
  },
]
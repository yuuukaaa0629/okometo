/**
 * ===================================================
 * types.ts — 16タイプのキャラクターデータ
 * ===================================================
 *
 * キャラクターの名前・説明文・画像を変更する場合は
 * このファイルを編集してください。
 *
 * 【各フィールドの説明】
 * id          : 内部管理キー（ユーザー画面には表示しない）
 * name        : キャラクター名（例：「炊き込みごはんさん」）
 * prefix      : nameの前に付くコピー（例：「想いを秘めた」）
 * catchphrase : あるある（結果カードの目立つ一言）
 * description : 性格の詳細説明
 * imagePath   : キャラクター画像のパス（public/assets/characters/）
 * accentColor : 結果カードのテーマカラー（16進数）
 * bgGradient  : 結果カードの背景グラデーション（Tailwind CSS のクラス）
 *
 * 【軸の意味】
 * e_or_i: 'E'=外へ広がる  'I'=内で深める
 * s_or_n: 'S'=具体・現実  'N'=発想・可能性
 * t_or_f: 'T'=論理・基準  'F'=人・価値観
 * j_or_p: 'J'=計画・確定  'P'=柔軟・余白
 */

export type GohanType = {
  id: string         // 内部管理キー（例: 'INTJ'）
  name: string       // キャラクター名（例: '炊き込みごはんさん'）
  prefix: string     // キャラクター名の前のコピー（例: '想いを秘めた'）
  catchphrase: string // あるある
  description: string // 説明文
  imagePath: string  // 画像パス（例: '/assets/characters/takikomi.webp'）
  accentColor: string // アクセントカラー（例: '#9A6438'）
  bgGradient: string  // 背景グラデーション（Tailwind CSS クラス文字列）
  // 判定に使う4軸の値
  e_or_i: 'E' | 'I'
  s_or_n: 'S' | 'N'
  t_or_f: 'T' | 'F'
  j_or_p: 'J' | 'P'
}

export const gohanTypes: GohanType[] = [
  // ---- NT気質（論理×発想） ----
  {
    id: 'INTJ',
    name: 'おにぎらずさん',
    prefix: '最適解を探す',
    catchphrase: '「それ、もっといいやり方ない？」を頭の中で考えてる。',
    description:
      'なんとなく続いているやり方より、「どうすればもっと良くなる？」を考えるタイプ。先を見ながら自分なりの答えを組み立て、納得したら静かに実行します。',
    imagePath: import.meta.env.BASE_URL + 'assets/characters/onigirazu.webp',
    accentColor: '#7A5344',
    bgGradient: 'from-amber-50 to-stone-100',
    e_or_i: 'I',
    s_or_n: 'N',
    t_or_f: 'T',
    j_or_p: 'J',
  },
  {
    id: 'INTP',
    name: 'TKGさん',
    prefix: 'とことん探究する',
    catchphrase: '卵かけるだけなのに、なぜか最適解を探してます。',
    description:
      '気になったことは、とことん知りたくなるタイプ。小さな違いにも「なんで？」が発動し、自分の中で筋が通るまで考えます。興味のあることへの探究心はかなり深め。',
    imagePath: import.meta.env.BASE_URL + 'assets/characters/tkg.webp',
    accentColor: '#6B5B3D',
    bgGradient: 'from-amber-50 to-yellow-100',
    e_or_i: 'I',
    s_or_n: 'N',
    t_or_f: 'T',
    j_or_p: 'P',
  },
  {
    id: 'ENTJ',
    name: 'カレーライスさん',
    prefix: '全体を動かす',
    catchphrase: '「で、ゴールはどこ？」が決まると一気に動く。',
    description:
      '目標が見えるほど力を発揮するタイプ。全体を見ながら必要なものを整理し、周りも巻き込みながら前へ進みます。「どうすれば実現できる？」を考えるのが得意。',
    imagePath: import.meta.env.BASE_URL + 'assets/characters/curry.webp',
    accentColor: '#B07020',
    bgGradient: 'from-orange-50 to-amber-100',
    e_or_i: 'E',
    s_or_n: 'N',
    t_or_f: 'T',
    j_or_p: 'J',
  },
  {
    id: 'ENTP',
    name: 'ライスバーガーさん',
    prefix: '常識をひっくり返す',
    catchphrase: '「それって本当にそうじゃないとダメ？」',
    description:
      '当たり前と言われるほど、別の可能性を考えたくなるタイプ。アイデアとアイデアを組み合わせて、新しい面白さを見つけます。思いついた瞬間が一番ワクワク。',
    imagePath: import.meta.env.BASE_URL + 'assets/characters/riceburger.webp',
    accentColor: '#7B3F8C',
    bgGradient: 'from-purple-50 to-violet-100',
    e_or_i: 'E',
    s_or_n: 'N',
    t_or_f: 'T',
    j_or_p: 'P',
  },

  // ---- NF気質（共感×発想） ----
  {
    id: 'INFJ',
    name: '炊き込みごはんさん',
    prefix: '想いを秘めた',
    catchphrase: '見た目は落ち着いてる。頭の中は具だくさん。',
    description:
      '静かに見えて、実はいろんなことを深く考えているタイプ。人の気持ちや物事の意味まで考えながら、自分の中でじっくり整理します。大切だと思ったことには芯が強い。',
    imagePath: import.meta.env.BASE_URL + 'assets/characters/takikomi.webp',
    accentColor: '#9A6438',
    bgGradient: 'from-orange-50 to-amber-100',
    e_or_i: 'I',
    s_or_n: 'N',
    t_or_f: 'F',
    j_or_p: 'J',
  },
  {
    id: 'INFP',
    name: 'いなり寿司さん',
    prefix: '自分の世界を大切にする',
    catchphrase: '「みんなが好き」より「私はこれが好き」。',
    description:
      '自分の気持ちや価値観を大切にするタイプ。周りで何が流行っていても、自分が「好き」と思える気持ちを大事にします。穏やかに見えて、心の中には自分だけの世界と譲れない想いを持っています。',
    imagePath: import.meta.env.BASE_URL + 'assets/characters/inari.webp',
    accentColor: '#C4783E',
    bgGradient: 'from-orange-50 to-yellow-100',
    e_or_i: 'I',
    s_or_n: 'N',
    t_or_f: 'F',
    j_or_p: 'P',
  },
  {
    id: 'ENFJ',
    name: 'ちらし寿司さん',
    prefix: 'みんなを輝かせる',
    catchphrase: '人のいいところ、本人より先に見つけがち。',
    description:
      '一人ひとりの良さを見つけて、人と人をつなぐのが得意なタイプ。みんなが楽しめているか自然と気にかけ、気づけば場全体を明るくしています。',
    imagePath: import.meta.env.BASE_URL + 'assets/characters/chirashi.webp',
    accentColor: '#C0392B',
    bgGradient: 'from-red-50 to-rose-100',
    e_or_i: 'E',
    s_or_n: 'N',
    t_or_f: 'F',
    j_or_p: 'J',
  },
  {
    id: 'ENFP',
    name: '手巻き寿司さん',
    prefix: 'ワクワクを巻き込む',
    catchphrase: '「次これやってみない？」がどんどん出てくる。',
    description:
      '好奇心に素直で、面白そうなことを見つけるのが得意なタイプ。自分が楽しんでいるうちに、気づけば周りまで巻き込んでいます。可能性があるほどワクワクします。',
    imagePath: import.meta.env.BASE_URL + 'assets/characters/temakizushi.webp',
    accentColor: '#E8A020',
    bgGradient: 'from-yellow-50 to-orange-100',
    e_or_i: 'E',
    s_or_n: 'N',
    t_or_f: 'F',
    j_or_p: 'P',
  },

  // ---- SJ気質（安定×現実） ----
  {
    id: 'ISTJ',
    name: '白ごはんさん',
    prefix: '結局頼られる',
    catchphrase: '派手じゃない。でも結局いちばん頼られる。',
    description:
      '約束や役割を大切にし、一つずつ確実に積み重ねるタイプ。目立つことより「ちゃんとやること」を大事にします。その安定感から、気づけば周囲に頼られる存在に。',
    imagePath: import.meta.env.BASE_URL + 'assets/characters/shirogohan.webp',
    accentColor: '#7A7060',
    bgGradient: 'from-stone-50 to-stone-100',
    e_or_i: 'I',
    s_or_n: 'S',
    t_or_f: 'T',
    j_or_p: 'J',
  },
  {
    id: 'ISFJ',
    name: 'お茶漬けさん',
    prefix: 'そっと寄り添う',
    catchphrase: '「大丈夫？」って言う前に、もう何かしてる。',
    description:
      '周りの小さな変化によく気づくタイプ。相手が必要としていることを考えて、さりげなく支えます。前に出なくても、その優しさに助けられている人は多いはず。',
    imagePath: import.meta.env.BASE_URL + 'assets/characters/ochazuke.webp',
    accentColor: '#A07848',
    bgGradient: 'from-amber-50 to-orange-100',
    e_or_i: 'I',
    s_or_n: 'S',
    t_or_f: 'F',
    j_or_p: 'J',
  },
  {
    id: 'ESTJ',
    name: '三色団子さん',
    prefix: 'きっちり整える',
    catchphrase: '「とりあえず集まろう」より、時間と場所まで決めたい。',
    description:
      'やるべきことを整理して、着実に進めるタイプ。役割や順番が見えると行動が速く、最後まできちんと形にします。みんなが動きやすい状態を作るのも得意。',
    imagePath: import.meta.env.BASE_URL + 'assets/characters/sanshokudango.webp',
    accentColor: '#8B4513',
    bgGradient: 'from-orange-50 to-amber-100',
    e_or_i: 'E',
    s_or_n: 'S',
    t_or_f: 'T',
    j_or_p: 'J',
  },
  {
    id: 'ESFJ',
    name: '赤飯さん',
    prefix: 'よろこびを分け合う',
    catchphrase: '誰かの「うれしい！」を一緒に喜びたい。',
    description:
      '人とのつながりを大切にするタイプ。誰かが喜んでいると自分もうれしくなり、みんなが心地よく過ごせるよう自然と気を配ります。人を思いやる行動力も魅力。',
    imagePath: import.meta.env.BASE_URL + 'assets/characters/sekihan.webp',
    accentColor: '#B03060',
    bgGradient: 'from-pink-50 to-rose-100',
    e_or_i: 'E',
    s_or_n: 'S',
    t_or_f: 'F',
    j_or_p: 'J',
  },

  // ---- SP気質（行動×現実） ----
  {
    id: 'ISTP',
    name: '焼きおにぎりさん',
    prefix: '感覚で仕上げる',
    catchphrase: '説明書を読むより、とりあえず触ってみる。',
    description:
      '実際にやってみながらコツをつかむタイプ。その場をよく見て、必要なことを冷静に判断します。余計なことはせず、ここぞという場面でサッと動ける実践派。',
    imagePath: import.meta.env.BASE_URL + 'assets/characters/yakionigiri.webp',
    accentColor: '#8B6914',
    bgGradient: 'from-amber-50 to-yellow-100',
    e_or_i: 'I',
    s_or_n: 'S',
    t_or_f: 'T',
    j_or_p: 'P',
  },
  {
    id: 'ISFP',
    name: '海鮮丼さん',
    prefix: '好きを味わう',
    catchphrase: '流行ってるかより「自分が好きかどうか」。',
    description:
      '自分の感覚を大切にしながら、目の前のものをじっくり楽しむタイプ。人と違っていても無理に合わせず、それぞれの良さをそのまま受け入れられる柔らかさがあります。',
    imagePath: import.meta.env.BASE_URL + 'assets/characters/kaisendon.webp',
    accentColor: '#C45C48',
    bgGradient: 'from-rose-50 to-orange-100',
    e_or_i: 'I',
    s_or_n: 'S',
    t_or_f: 'F',
    j_or_p: 'P',
  },
  {
    id: 'ESTP',
    name: 'チャーハンさん',
    prefix: 'まず動いちゃう',
    catchphrase: '「どうする？」って話してる間に、もうフライパン握ってます。',
    description:
      '考え続けるより、まずやってみるタイプ。その場の状況を素早くつかみ、臨機応変に動けます。変化やハプニングさえ楽しみながら突破していく行動派。',
    imagePath: import.meta.env.BASE_URL + 'assets/characters/chahan.webp',
    accentColor: '#C06020',
    bgGradient: 'from-orange-50 to-red-100',
    e_or_i: 'E',
    s_or_n: 'S',
    t_or_f: 'T',
    j_or_p: 'P',
  },
  {
    id: 'ESFP',
    name: 'オムライスさん',
    prefix: 'みんなを笑顔にする',
    catchphrase: '「せっかくなら楽しくしよう」が基本姿勢。',
    description:
      '今この瞬間を楽しむのが上手なタイプ。人との時間や楽しい体験を大切にし、自然なリアクションで場を明るくします。一緒にいる人まで楽しい気分にさせる存在。',
    imagePath: import.meta.env.BASE_URL + 'assets/characters/omurice.webp',
    accentColor: '#D4880A',
    bgGradient: 'from-yellow-50 to-amber-100',
    e_or_i: 'E',
    s_or_n: 'S',
    t_or_f: 'F',
    j_or_p: 'P',
  },
]

/**
 * IDでタイプを検索するヘルパー関数
 * 例: getTypeById('INFJ') → 炊き込みごはんさんのデータ
 */
export function getTypeById(id: string): GohanType | undefined {
  return gohanTypes.find((t) => t.id === id)
}

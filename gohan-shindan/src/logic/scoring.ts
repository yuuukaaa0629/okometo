/**
 * ===================================================
 * scoring.ts — 診断の採点ロジック
 * ===================================================
 *
 * このファイルは「回答データ → タイプ判定」の計算を行います。
 * UIとは完全に分離されているため、質問文やデザインを変えても
 * このファイルは変更不要です。
 */

import { type AxisId, type Question, questions } from '../data/questions'
import { type GohanType, gohanTypes } from '../data/types'

/** 各軸のスコア（AとBの回答数） */
export type AxisScore = {
  aCount: number // Aを選んだ回数（0〜5）
  bCount: number // Bを選んだ回数（0〜5）
}

/** 各軸の傾きの強さ */
export type AxisStrength = 'very_strong' | 'strong' | 'slight'

/** 全軸のスコアまとめ */
export type AllAxisScores = Record<AxisId, AxisScore>

/** 全軸の強度まとめ */
export type AllAxisStrengths = Record<AxisId, AxisStrength>

/** 採点結果 */
export type ScoringResult = {
  axisScores: AllAxisScores
  axisStrengths: AllAxisStrengths
  typeId: string      // 例: 'INFJ'
  gohanType: GohanType
}

/**
 * 20問の回答から各軸のスコアを集計する
 *
 * aIsFirst フラグを考慮して「前者 vs 後者」のカウントに変換する。
 *
 * aIsFirst: true  の問い → A = 前者(E/S/T/J)、B = 後者(I/N/F/P)
 * aIsFirst: false の問い → A = 後者(I/N/F/P)、B = 前者(E/S/T/J)
 *
 * ここでの aCount / bCount は「画面上のA/B選択数」ではなく、
 * 「軸の前者 vs 後者の選択数」として扱う。
 * （aCount = 前者寄り、bCount = 後者寄り）
 *
 * @param answers - 20問の回答配列（'A' or 'B'）
 * @returns 各軸の前者カウント(aCount)・後者カウント(bCount)
 */
export function calcAxisScores(answers: ('A' | 'B')[]): AllAxisScores {
  // 全軸のスコアを0で初期化
  const scores: AllAxisScores = {
    E_I: { aCount: 0, bCount: 0 },
    S_N: { aCount: 0, bCount: 0 },
    T_F: { aCount: 0, bCount: 0 },
    J_P: { aCount: 0, bCount: 0 },
  }

  answers.forEach((answer, index) => {
    const question: Question = questions[index]
    if (!question) return

    const axis = question.axis

    // aIsFirst と回答の組み合わせから「前者か後者か」を判定する
    //
    // aIsFirst=true  かつ A → 前者 (+aCount)
    // aIsFirst=true  かつ B → 後者 (+bCount)
    // aIsFirst=false かつ A → 後者 (+bCount)  ← ここが反転
    // aIsFirst=false かつ B → 前者 (+aCount)  ← ここが反転
    const choseFirst =
      (question.aIsFirst && answer === 'A') ||
      (!question.aIsFirst && answer === 'B')

    if (choseFirst) {
      scores[axis].aCount += 1 // 前者（E/S/T/J）寄り
    } else {
      scores[axis].bCount += 1 // 後者（I/N/F/P）寄り
    }
  })

  return scores
}

/**
 * スコアの差から「傾きの強さ」を判定する
 *
 * 5問中の回答数で判定：
 * 5-0 → very_strong（圧倒的にその傾向）
 * 4-1 → strong（明確にその傾向）
 * 3-2 → slight（どちらかといえばその傾向）
 *
 * @param score - ある軸のスコア
 * @returns 強度ラベル
 */
export function calcStrength(score: AxisScore): AxisStrength {
  const diff = Math.abs(score.aCount - score.bCount)
  if (diff === 5) return 'very_strong'
  if (diff === 3) return 'strong'
  return 'slight' // diff === 1
}

/**
 * 各軸のスコアから4文字のタイプIDを生成する
 *
 * calcAxisScores の時点で aIsFirst の反転処理済みのため、
 * ここでは「aCount（前者）> bCount（後者）なら前者の文字」と
 * シンプルに判定するだけでよい。
 *
 * 例: E_I軸で aCount(前者=E) が多い → 'E'
 *     S_N軸で bCount(後者=N) が多い → 'N'
 *     → 組み合わせて 'ENTJ' など
 *
 * @param scores - calcAxisScores が返した全軸スコア
 * @returns タイプID（例: 'INFJ'）
 */
export function calcTypeId(scores: AllAxisScores): string {
  // 各軸について「どちらが多かったか」を判定する
  const axes: AxisId[] = ['E_I', 'S_N', 'T_F', 'J_P']
  const letters: string[] = []

  axes.forEach((axis) => {
    const score = scores[axis]
    // aCount = 前者(E/S/T/J)寄りの票数、bCount = 後者(I/N/F/P)寄りの票数
    // （calcAxisScores で aIsFirst の反転処理済み）
    // 同数は発生しない（各軸5問のため）
    const firstWins = score.aCount > score.bCount

    // 軸ごとに対応する文字を返す
    switch (axis) {
      case 'E_I':
        letters.push(firstWins ? 'E' : 'I')
        break
      case 'S_N':
        letters.push(firstWins ? 'S' : 'N')
        break
      case 'T_F':
        letters.push(firstWins ? 'T' : 'F')
        break
      case 'J_P':
        letters.push(firstWins ? 'J' : 'P')
        break
    }
  })

  return letters.join('') // 例: 'INFJ'
}

/**
 * 20問の回答からフルの採点結果を返すメイン関数
 *
 * 使い方:
 * const result = calcResult(answers)
 * console.log(result.gohanType.name) // '炊き込みごはんさん'
 *
 * @param answers - 20問の回答配列（'A' or 'B'）
 * @returns 採点結果（スコア・強度・タイプ情報）
 */
export function calcResult(answers: ('A' | 'B')[]): ScoringResult {
  // ステップ1: 各軸のA/Bカウントを集計
  const axisScores = calcAxisScores(answers)

  // ステップ2: 各軸の強度を計算
  const axisStrengths: AllAxisStrengths = {
    E_I: calcStrength(axisScores.E_I),
    S_N: calcStrength(axisScores.S_N),
    T_F: calcStrength(axisScores.T_F),
    J_P: calcStrength(axisScores.J_P),
  }

  // ステップ3: 4文字のタイプIDを生成（例: 'INFJ'）
  const typeId = calcTypeId(axisScores)

  // ステップ4: タイプIDからキャラクターデータを取得
  const gohanType = gohanTypes.find((t) => t.id === typeId)

  // 万が一タイプが見つからない場合は最初のタイプで代替
  if (!gohanType) {
    console.warn(`タイプ ${typeId} が見つかりません。デフォルトタイプを使用します。`)
    return {
      axisScores,
      axisStrengths,
      typeId,
      gohanType: gohanTypes[0],
    }
  }

  return {
    axisScores,
    axisStrengths,
    typeId,
    gohanType,
  }
}

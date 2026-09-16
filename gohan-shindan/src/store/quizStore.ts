/**
 * ===================================================
 * quizStore.ts — 診断の状態管理
 * ===================================================
 *
 * Zustandを使って診断中の状態を管理します。
 * localStorage に保存することで、
 * 誤ってページをリロードしても回答が復元されます。
 *
 * 保存する情報（個人情報は一切含みません）:
 * - 現在の画面（top / instruction / quiz / result）
 * - 現在の質問番号
 * - 20問の回答
 * - 診断結果のタイプID
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { type ScoringResult, calcResult } from '../logic/scoring'

/** 現在の画面フェーズ */
export type Phase = 'top' | 'instruction' | 'quiz' | 'result'

/** ストアが管理する状態の型定義 */
type QuizState = {
  // ---- 状態 ----
  phase: Phase
  currentQuestion: number          // 現在の質問インデックス（0〜19）
  answers: ('A' | 'B' | null)[]   // 20問分の回答（未回答はnull）
  scoringResult: ScoringResult | null // 採点結果

  // ---- アクション（状態を変更する関数） ----
  /** 診断説明画面へ進む */
  goToInstruction: () => void

  /** 診断開始（Q1から始める） */
  startQuiz: () => void

  /** 回答を記録して次の質問へ進む */
  answerQuestion: (answer: 'A' | 'B') => void

  /** 1問前に戻る */
  goBack: () => void

  /** 再診断（状態をリセットしてトップへ） */
  resetQuiz: () => void
}

/** 回答配列の初期値（20問分、すべてnull） */
const initialAnswers: ('A' | 'B' | null)[] = Array(20).fill(null)

export const useQuizStore = create<QuizState>()(
  // persist: ブラウザのlocalStorageに自動保存・復元する
  persist(
    (set, get) => ({
      // ---- 初期状態 ----
      phase: 'top',
      currentQuestion: 0,
      answers: [...initialAnswers],
      scoringResult: null,

      // ---- アクション ----

      /** トップ → 説明画面 */
      goToInstruction: () => {
        set({ phase: 'instruction' })
      },

      /** 説明画面 → Q1開始 */
      startQuiz: () => {
        set({
          phase: 'quiz',
          currentQuestion: 0,
          answers: [...initialAnswers],
          scoringResult: null,
        })
      },

      /**
       * 回答を記録する
       * - 回答を answers 配列に保存
       * - 20問目を回答したら採点して結果画面へ
       * - それ以外は次の質問へ
       */
      answerQuestion: (answer: 'A' | 'B') => {
        const { currentQuestion, answers } = get()

        // 回答を配列に記録
        const newAnswers = [...answers]
        newAnswers[currentQuestion] = answer

        const isLastQuestion = currentQuestion === 19

        if (isLastQuestion) {
          // 20問すべて回答済み → 採点して結果画面へ
          // nullが残っていないことを確認してから採点
          const completedAnswers = newAnswers.filter(
            (a): a is 'A' | 'B' => a !== null
          )

          if (completedAnswers.length === 20) {
            const result = calcResult(completedAnswers)
            set({
              answers: newAnswers,
              scoringResult: result,
              phase: 'result',
            })
          }
        } else {
          // まだ続きがある → 次の質問へ
          set({
            answers: newAnswers,
            currentQuestion: currentQuestion + 1,
          })
        }
      },

      /** 1問前に戻る（Q1より前には戻れない） */
      goBack: () => {
        const { currentQuestion, phase } = get()

        if (phase === 'quiz' && currentQuestion > 0) {
          // 前の回答をnullに戻して1問前へ
          const newAnswers = [...get().answers]
          newAnswers[currentQuestion - 1] = null
          set({
            currentQuestion: currentQuestion - 1,
            answers: newAnswers,
          })
        } else if (phase === 'quiz' && currentQuestion === 0) {
          // Q1の状態で戻る → 説明画面へ
          set({ phase: 'instruction' })
        } else if (phase === 'instruction') {
          // 説明画面で戻る → トップへ
          set({ phase: 'top' })
        }
      },

      /** 診断をリセットしてトップへ戻る */
      resetQuiz: () => {
        set({
          phase: 'top',
          currentQuestion: 0,
          answers: [...initialAnswers],
          scoringResult: null,
        })
      },
    }),

    // --- localStorage設定 ---
    {
      name: 'gohan-sindan-quiz', // localStorageのキー名
      // 保存対象の状態を絞る（関数は保存不要）
      partialize: (state) => ({
        phase: state.phase,
        currentQuestion: state.currentQuestion,
        answers: state.answers,
        scoringResult: state.scoringResult,
      }),
    }
  )
)

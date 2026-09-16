/**
 * QuizPage.tsx — 質問画面
 * 20問の2択質問を1問ずつ表示する。
 * 回答タップ → 視覚フィードバック → 自動で次の質問へ。
 */

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { questions } from '../data/questions'
import { useQuizStore } from '../store/quizStore'
import { ProgressBar } from '../components/ui/ProgressBar'
import { AnswerCard } from '../components/ui/AnswerCard'
import { useAnalytics } from '../components/analytics/useAnalytics'

const AUTO_ADVANCE_DELAY = 480

export function QuizPage() {
  const currentQuestion = useQuizStore((s) => s.currentQuestion)
  const answerQuestion = useQuizStore((s) => s.answerQuestion)
  const goBack = useQuizStore((s) => s.goBack)
  const { trackEvent } = useAnalytics()

  const [selectedAnswer, setSelectedAnswer] = useState<'A' | 'B' | null>(null)
  const isAdvancing = useRef(false)

  const question = questions[currentQuestion]
  const questionNumber = currentQuestion + 1

  useEffect(() => {
    setSelectedAnswer(null)
    isAdvancing.current = false
    trackEvent('quiz_question', { questionNumber })
  }, [currentQuestion])

  const handleAnswer = (answer: 'A' | 'B') => {
    if (isAdvancing.current) return
    isAdvancing.current = true
    setSelectedAnswer(answer)
    setTimeout(() => answerQuestion(answer), AUTO_ADVANCE_DELAY)
  }

  if (!question) return null

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100dvh',
        background: 'var(--bg-surface)',
      }}
    >
      {/* プログレスバー＋戻るボタン（固定ヘッダー） */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          background: 'var(--bg-surface)',
          zIndex: 10,
          borderBottom: '1px solid var(--border-soft)',
        }}
      >
        <ProgressBar
          current={questionNumber}
          total={questions.length}
          onBack={goBack}
          backDisabled={selectedAnswer !== null}
        />
      </div>

      {/* 質問・回答エリア */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          padding: '28px 20px 40px',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            style={{ display: 'flex', flexDirection: 'column', flex: 1 }}
          >
            {/* 質問文 */}
            <p
              style={{
                fontSize: '1.0625rem',
                fontWeight: 'bold',
                lineHeight: 1.7,
                color: 'var(--text-primary)',
                marginBottom: 28,
              }}
            >
              {question.text}
            </p>

            {/* 回答カード2枚 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
              <AnswerCard
                text={question.optionA}
                isSelected={selectedAnswer === 'A'}
                isDisabled={selectedAnswer !== null}
                onClick={() => handleAnswer('A')}
              />
              <AnswerCard
                text={question.optionB}
                isSelected={selectedAnswer === 'B'}
                isDisabled={selectedAnswer !== null}
                onClick={() => handleAnswer('B')}
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

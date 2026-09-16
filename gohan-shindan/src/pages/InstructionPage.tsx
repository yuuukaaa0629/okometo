/**
 * InstructionPage.tsx — 診断説明画面
 * 「考えすぎなくてOK！」などの短い案内を表示する。
 */

import { motion } from 'framer-motion'
import { useQuizStore } from '../store/quizStore'

const POINTS = [
  { label: '考えすぎなくてOK！' },
  { label: '「こうありたい」ではなく、\n普段の自分に近い方を選んでください。' },
  { label: 'どちらも当てはまるときは、\n"どちらかといえば"で大丈夫です。' },
]

export function InstructionPage() {
  const startQuiz = useQuizStore((s) => s.startQuiz)
  const goBack = useQuizStore((s) => s.goBack)

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100dvh',
        background: 'var(--bg-surface)',
      }}
    >
      {/* 戻るボタン */}
      <div style={{ padding: '16px 20px 0' }}>
        <button
          onClick={goBack}
          aria-label="トップに戻る"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            padding: '6px 12px',
            borderRadius: 8,
            border: '1.5px solid var(--border-soft)',
            background: 'var(--bg-base)',
            color: 'var(--text-secondary)',
            fontSize: '0.8125rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
              d="M9 2L4 7L9 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          もどる
        </button>
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 24px 40px',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          {/* タイトル */}
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <h2
              style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                color: 'var(--text-primary)',
              }}
            >
              はじめる前に
            </h2>
            <div className="divider" style={{ marginTop: 10 }} />
          </div>

          {/* 3つのポイント */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 36 }}>
            {POINTS.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.28, delay: 0.1 + i * 0.07 }}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 14,
                  padding: '16px 18px',
                  background: 'var(--bg-base)',
                  borderRadius: 10,
                  border: '1px solid var(--border-soft)',
                }}
              >
                {/* 番号 */}
                <span
                  style={{
                    flexShrink: 0,
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    background: 'var(--accent-sub)',
                    color: '#fff',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: 1,
                    opacity: 0.85,
                  }}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <p
                  style={{
                    fontSize: '0.9375rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.65,
                    whiteSpace: 'pre-line',
                    margin: 0,
                  }}
                >
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* 開始ボタン */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.28, delay: 0.38 }}
          >
            <button
              className="btn-primary"
              style={{ fontSize: '1.0625rem', padding: '1.1rem 1.5rem' }}
              onClick={startQuiz}
              aria-label="Q1から診断を開始する"
            >
              さっそく診断する
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

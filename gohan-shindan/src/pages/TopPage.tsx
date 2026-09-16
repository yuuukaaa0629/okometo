/**
 * TopPage.tsx — トップ画面
 * 「あなたは、何ごはん？」のメインコピーと診断開始ボタン。
 * 商品は売り込まない。ブランドロゴは小さく表示のみ。
 */

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useQuizStore } from '../store/quizStore'
import { useAnalytics } from '../components/analytics/useAnalytics'

export function TopPage() {
  const goToInstruction = useQuizStore((s) => s.goToInstruction)
  const { trackEvent } = useAnalytics()

  useEffect(() => { trackEvent('page_view_top') }, [])

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100dvh',
        background: 'var(--bg-surface)',
      }}
    >
      {/* ヘッダー */}
      <header
        style={{
          padding: '16px 20px 8px',
          display: 'flex',
          justifyContent: 'flex-end',
        }}
      >
        <span
          style={{
            fontSize: '0.6875rem',
            color: 'var(--text-muted)',
            fontWeight: 'bold',
            letterSpacing: '0.1em',
          }}
        >
          お米とより
        </span>
      </header>

      {/* メインコンテンツ */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 24px 40px',
        }}
      >
        {/* タイトルビジュアル（添付のメインイラスト） */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{ textAlign: 'center', marginBottom: 20, width: '100%' }}
        >
          <h1 style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
            あなたは、何ごはん？
          </h1>
          <img
            src={import.meta.env.BASE_URL + 'assets/hero-top.webp'}
            alt="あなたは、何ごはん？ 診断します。"
            width={731}
            height={869}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            style={{
              display: 'block',
              width: 'calc(100% + 48px)',
              maxWidth: 'none',
              height: 'auto',
              // 画像自体に含まれる下側の余白を詰めて、説明文を近づける
              margin: '0 -24px -64px',
            }}
          />
          <p
            style={{
              fontSize: '0.9375rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.75,
              maxWidth: 280,
              margin: '0 auto',
            }}
          >
            20個の質問に答えると、あなたを<br />
            16種類の<strong style={{ color: 'var(--text-primary)' }}>"ごはんタイプ"</strong>に<br />
            例えて診断します。
          </p>
        </motion.div>

        {/* 診断情報タグ */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          style={{ display: 'flex', gap: 10, marginBottom: 36 }}
        >
          {['全20問', '約2分'].map((label) => (
            <span
              key={label}
              style={{
                fontSize: '0.8125rem',
                color: 'var(--text-muted)',
                background: 'var(--bg-base)',
                borderRadius: 9999,
                padding: '6px 16px',
                border: '1px solid var(--border-soft)',
              }}
            >
              {label}
            </span>
          ))}
        </motion.div>

        {/* 診断開始ボタン */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          style={{ width: '100%', maxWidth: 320 }}
        >
          <button
            className="btn-primary"
            style={{ fontSize: '1.0625rem', padding: '1.1rem 1.5rem' }}
            onClick={goToInstruction}
            aria-label="ごはんタイプ診断を始める"
          >
            診断してみる
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          style={{
            marginTop: 20,
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            textAlign: 'center',
          }}
        >
          会員登録・個人情報入力は不要です
        </motion.p>
      </div>

      {/* フッター */}
      <footer style={{ padding: '12px 20px 16px', textAlign: 'center' }}>
        <p style={{ fontSize: '0.6875rem', color: 'var(--border-soft)' }}>
          ごはんタイプ診断は独自の性格傾向診断です。
        </p>
      </footer>
    </div>
  )
}

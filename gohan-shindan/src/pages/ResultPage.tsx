/**
 * ResultPage.tsx — 結果画面
 *
 * デザイン方針：
 * 「雑誌や絵本に載っている診断ページをWebで見ている」感覚。
 * キャラクターが最大の主役。UIパーツが主張しすぎない。
 * 青はメインに使わない。強いshadowや丸カードを廃止。
 *
 * 構成（上から）:
 * 1. SNSシェアリンク経由バナー（該当時のみ）
 * 2. ファーストビュー（アナウンス → キャラクター → タイプ名）
 * 3. あるある
 * 4. 説明文
 * 5. シェア導線（シェアボタン → 保存 → 再診断）
 * 6. ブランド紹介 + EC CTA
 * 7. フッター
 * 8. 画像生成用の非表示カード
 */

import { useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useQuizStore } from '../store/quizStore'
import { getTypeById } from '../data/types'
import { CharacterImage } from '../components/ui/CharacterImage'
import { ResultCard } from '../components/share/ResultCard'
import { ShareButton } from '../components/share/ShareButton'
import { SaveImageButton } from '../components/share/SaveImageButton'
import { BrandSection } from '../components/share/BrandSection'
import { useAnalytics } from '../components/analytics/useAnalytics'

export function ResultPage() {
  const { typeId } = useParams<{ typeId?: string }>()
  const navigate = useNavigate()
  const scoringResult = useQuizStore((s) => s.scoringResult)
  const resetQuiz = useQuizStore((s) => s.resetQuiz)
  const goToInstruction = useQuizStore((s) => s.goToInstruction)
  const { trackEvent } = useAnalytics()
  const cardRef = useRef<HTMLDivElement>(null)

  const isSharedLink = !!typeId
  const gohanType = typeId
    ? getTypeById(typeId.toUpperCase())
    : scoringResult?.gohanType

  const axisTendencies = scoringResult && !isSharedLink
    ? [
        { axis: 'E_I' as const, leftLabel: 'みんなでわいわい', rightLabel: 'ひとりでじっくり' },
        { axis: 'S_N' as const, leftLabel: '目の前をしっかり', rightLabel: '想像がふくらむ' },
        { axis: 'T_F' as const, leftLabel: '筋道きっちり', rightLabel: '気持ちほっこり' },
        { axis: 'J_P' as const, leftLabel: '段取りよく', rightLabel: '気分でアレンジ' },
      ]
    : []

  const startFromSharedResult = () => {
    goToInstruction()
    navigate('/')
  }

  useEffect(() => {
    if (gohanType) {
      trackEvent('quiz_complete', { typeId: gohanType.id })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [gohanType?.id])

  /* タイプが特定できない場合 */
  if (!gohanType) {
    return (
      <div
        style={{ color: 'var(--text-primary)' }}
        className="flex flex-col min-h-dvh items-center justify-center p-6 text-center"
      >
        <p style={{ fontSize: 56, marginBottom: 16 }} aria-hidden="true">🍚</p>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: '0.9375rem' }}>
          診断結果が見つかりませんでした。
        </p>
        <button
          className="btn-primary"
          style={{ maxWidth: 280 }}
          onClick={startFromSharedResult}
        >
          診断してみる
        </button>
      </div>
    )
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--bg-surface)',
      }}
    >

      {/* =====================================================
          SNSシェアリンク経由バナー
          ===================================================== */}
      {isSharedLink && (
        <div
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 20,
            backgroundColor: 'var(--accent-main)',
            color: '#fff',
            padding: '10px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            fontSize: '0.8125rem',
            fontWeight: 'bold',
          }}
        >
          <span>あなたのごはんタイプも診断してみる？</span>
          <button
            onClick={startFromSharedResult}
            style={{
              backgroundColor: '#fff',
              color: 'var(--accent-main)',
              border: 'none',
              borderRadius: 9999,
              padding: '4px 12px',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
            aria-label="ごはんタイプ診断を始める"
          >
            診断する
          </button>
        </div>
      )}

      {/* =====================================================
          ファーストビュー
          ===================================================== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45 }}
        style={{
          /* タイプカラーを極薄くページ上部にのせる */
          background: `linear-gradient(180deg, ${gohanType.accentColor}14 0%, var(--bg-surface) 72%)`,
          paddingTop: 40,
          paddingBottom: 8,
          textAlign: 'center',
        }}
      >
        {/* アナウンス文 */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          style={{ marginBottom: 28 }}
        >
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: 4 }}>
            診断結果が出ました！
          </p>
          <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>
            あなたのごはんタイプは……
          </p>
        </motion.div>

        {/* キャラクタービジュアル（最大の主役） */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.18, type: 'spring', stiffness: 220, damping: 18 }}
          style={{ marginBottom: 24 }}
        >
          <CharacterImage
            imagePath={gohanType.imagePath}
            name={gohanType.name}
            accentColor={gohanType.accentColor}
            size="lg"
          />
        </motion.div>

        {/* prefix + タイプ名 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.3 }}
          style={{ paddingBottom: 32, paddingLeft: 24, paddingRight: 24 }}
        >
          <p
            style={{
              fontSize: '0.8125rem',
              fontWeight: 'bold',
              letterSpacing: '0.06em',
              color: 'var(--accent-main)',
              marginBottom: 6,
            }}
          >
            {gohanType.prefix}
          </p>
          <h1
            style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              letterSpacing: '-0.01em',
              lineHeight: 1.2,
              color: 'var(--text-primary)',
              margin: 0,
            }}
          >
            {gohanType.name}
          </h1>
        </motion.div>
      </motion.div>

      {/* =====================================================
          あるある
          ===================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, delay: 0.4 }}
        style={{
          margin: '0 24px 8px',
          padding: '18px 20px',
          background: 'var(--bg-muted)',
          borderRadius: 12,
          borderLeft: '3px solid var(--accent-main)',
          position: 'relative',
        }}
      >
        {/* ラベル */}
        <p
          style={{
            fontSize: '0.6875rem',
            fontWeight: 'bold',
            letterSpacing: '0.1em',
            color: gohanType.accentColor,
            marginBottom: 8,
            textTransform: 'uppercase',
          }}
        >
          あるある
        </p>
        <p
          style={{
            fontSize: '1rem',
            fontWeight: 'bold',
            lineHeight: 1.65,
            color: 'var(--text-primary)',
            margin: 0,
          }}
        >
          {gohanType.catchphrase}
        </p>

        {/* 右下の小さな装飾点 */}
        <svg
          style={{ position: 'absolute', bottom: 10, right: 14, opacity: 0.25 }}
          width="24" height="12" viewBox="0 0 24 12"
          aria-hidden="true"
        >
          {[0, 8, 16].map((x) =>
            [0, 6].map((y) => (
              <circle key={`${x}-${y}`} cx={x + 4} cy={y + 3} r="1.5" fill={gohanType.accentColor} />
            ))
          )}
        </svg>
      </motion.div>

      {/* =====================================================
          説明文（紙面風、カード感を弱める）
          ===================================================== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.32, delay: 0.5 }}
        style={{ padding: '20px 24px 28px' }}
      >
        <p
          style={{
            fontSize: '0.75rem',
            fontWeight: 'bold',
            letterSpacing: '0.08em',
            color: 'var(--text-muted)',
            marginBottom: 10,
          }}
        >
          どんなタイプ？
        </p>
        <p
          style={{
            fontSize: '0.9375rem',
            lineHeight: 1.8,
            color: 'var(--text-secondary)',
            margin: 0,
          }}
        >
          {gohanType.description}
        </p>

        {/* 区切り */}
        <div style={{ marginTop: 24 }}>
          <div className="divider" />
        </div>
      </motion.div>

      {/* 回答から見える4軸の傾向 */}
      {scoringResult && axisTendencies.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.55 }}
          style={{
            margin: '0 24px 28px',
            padding: 20,
            background: 'var(--bg-base)',
            border: '1px solid var(--border-soft)',
            borderRadius: 16,
          }}
          aria-labelledby="axis-tendency-heading"
        >
          <h2 id="axis-tendency-heading" style={{ margin: '0 0 4px', fontSize: '0.9375rem', textAlign: 'center' }}>
            あなたのごはんバランス
          </h2>
          <p style={{ margin: '0 0 18px', fontSize: '0.6875rem', color: 'var(--text-muted)', textAlign: 'center' }}>
            どちらもあなたらしい味わい。今のバランスを見てみよう。
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {axisTendencies.map(({ axis, leftLabel, rightLabel }) => {
              const score = scoringResult.axisScores[axis]
              const leftPercent = score.aCount * 20
              const rightPercent = score.bCount * 20

              return (
                <div key={axis}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
                    <span style={{ fontSize: '0.75rem', color: leftPercent > rightPercent ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                      {leftLabel} · {leftPercent}%
                    </span>
                    <span style={{ fontSize: '0.75rem', color: rightPercent > leftPercent ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                      {rightPercent}% · {rightLabel}
                    </span>
                  </div>
                  <div style={{ display: 'flex', height: 8, overflow: 'hidden', borderRadius: 9999, background: 'var(--border-soft)' }}>
                    <div style={{ width: `${leftPercent}%`, background: leftPercent > rightPercent ? 'var(--accent-main)' : 'var(--accent-sub)' }} />
                    <div style={{ width: `${rightPercent}%`, background: rightPercent > leftPercent ? 'var(--accent-main)' : 'var(--accent-sub)', opacity: 0.72 }} />
                  </div>
                </div>
              )
            })}
          </div>
        </motion.section>
      )}

      {/* =====================================================
          シェア導線
          優先順位: シェアする(Lv1) > 画像保存(Lv2) > 再診断(Lv2)
          ===================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, delay: 0.6 }}
        style={{ padding: '4px 24px 28px', display: 'flex', flexDirection: 'column', gap: 12 }}
      >
        {/* 小見出し */}
        <p
          style={{
            textAlign: 'center',
            fontSize: '0.8125rem',
            color: 'var(--text-muted)',
            marginBottom: 2,
          }}
        >
          友達にも教えてあげよう
        </p>

        {/* Lv1：シェアする（メインCTA） */}
        <ShareButton
          gohanType={gohanType}
          onShare={() => trackEvent('result_share_click')}
        />

        {/* Lv2：画像保存・再診断（セカンダリ） */}
        <SaveImageButton
          cardRef={cardRef}
          gohanType={gohanType}
          onSave={() => trackEvent('result_save_click')}
        />

        <button
          className="btn-secondary"
          onClick={() => { trackEvent('quiz_restart'); resetQuiz() }}
          aria-label="最初からもう一度診断する"
        >
          もう一度診断する
        </button>
      </motion.div>

      {/* =====================================================
          ブランド紹介 + EC CTA
          ===================================================== */}
      <BrandSection />

      {/* フッター */}
      <footer
        style={{
          padding: '24px 24px 32px',
          textAlign: 'center',
          borderTop: '1px solid var(--border-soft)',
        }}
      >
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4 }}>
          ごはんタイプ診断 ｜ お米とより
        </p>
        <p style={{ fontSize: '0.6875rem', color: 'var(--border-soft)' }}>
          本診断はMBTI公式診断ではありません。
        </p>
      </footer>

      {/* 画像生成用の非表示カード（html2canvas 用） */}
      <div
        style={{ position: 'absolute', left: -9999, top: 0, pointerEvents: 'none' }}
        aria-hidden="true"
      >
        <ResultCard
          ref={cardRef}
          gohanType={gohanType}
          axisScores={scoringResult?.axisScores}
        />
      </div>
    </div>
  )
}

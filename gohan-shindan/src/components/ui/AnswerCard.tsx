/**
 * AnswerCard.tsx — 回答選択カード
 *
 * タップで回答を選ぶカードコンポーネント。
 * 選択時は視覚フィードバック（色変化＋チェック）を表示する。
 *
 * デザイン方針：
 * - 通常状態：やわらかい白地＋薄い枠線（過剰な影なし）
 * - 選択状態：アクセントカラー（くすみ朱赤）の薄い背景＋左ライン
 * - 青・濃い緑は使わない
 */

import { motion } from 'framer-motion'

type AnswerCardProps = {
  text: string
  isSelected: boolean
  isDisabled: boolean
  onClick: () => void
}

export function AnswerCard({ text, isSelected, isDisabled, onClick }: AnswerCardProps) {
  return (
    <motion.button
      whileTap={{ scale: isDisabled ? 1 : 0.97 }}
      transition={{ duration: 0.1 }}
      onClick={onClick}
      disabled={isDisabled}
      style={{
        width: '100%',
        textAlign: 'left',
        minHeight: 72,
        padding: '18px 18px 18px 16px',
        borderRadius: 10,
        border: isSelected
          ? `1.5px solid var(--accent-main)`
          : '1.5px solid var(--border-soft)',
        background: isSelected
          ? 'var(--bg-muted)'   /* ピーチベージュ */
          : 'var(--bg-surface)',
        cursor: isDisabled ? 'default' : 'pointer',
        opacity: isDisabled && !isSelected ? 0.45 : 1,
        transition: 'background 0.12s, border-color 0.12s, opacity 0.12s',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        WebkitTapHighlightColor: 'transparent',
        /* 選択時は左ラインをアクセントカラーで */
        boxShadow: isSelected
          ? `inset 3px 0 0 var(--accent-main)`
          : 'none',
        outline: 'none',
      }}
      aria-pressed={isSelected}
    >
      {/* チェックサークル */}
      <div
        style={{
          flexShrink: 0,
          width: 22,
          height: 22,
          borderRadius: '50%',
          border: isSelected ? '2px solid var(--accent-main)' : '1.5px solid var(--border-soft)',
          background: isSelected ? 'var(--accent-main)' : 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.12s',
        }}
        aria-hidden="true"
      >
        {isSelected && (
          <svg width="11" height="9" viewBox="0 0 11 9" fill="none" aria-hidden="true">
            <path
              d="M1 4.5L4 7.5L10 1"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      {/* 回答テキスト */}
      <span
        style={{
          fontSize: '0.9375rem',
          lineHeight: 1.6,
          color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
          fontWeight: isSelected ? 'bold' : 'normal',
        }}
      >
        {text}
      </span>
    </motion.button>
  )
}

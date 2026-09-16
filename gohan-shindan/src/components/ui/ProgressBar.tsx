/**
 * ProgressBar.tsx — 診断の進捗ナビゲーションバー
 *
 * 「ひとつ戻る」ボタンを左端に配置し、
 * 進捗テキスト・バーと1つのナビゲーション行として見せる。
 * 戻るボタンをここに置くことで、位置が一定で見つけやすい。
 */

type ProgressBarProps = {
  current: number
  total: number
  onBack?: () => void      // 戻るボタンのコールバック（省略時は非表示）
  backDisabled?: boolean   // 回答後など操作を無効化する
}

export function ProgressBar({ current, total, onBack, backDisabled }: ProgressBarProps) {
  const percent = Math.round((current / total) * 100)

  return (
    <div style={{ padding: '12px 16px 10px' }}>

      {/* 上段：戻るボタン ＋ 進捗テキスト */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 8,
        }}
      >
        {/* 戻るボタン */}
        {onBack && (
          <button
            onClick={onBack}
            disabled={backDisabled}
            aria-label="ひとつ前の質問に戻る"
            style={{
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              padding: '6px 10px',
              borderRadius: 8,
              border: '1.5px solid var(--border-soft)',
              background: backDisabled ? 'transparent' : 'var(--bg-base)',
              color: backDisabled ? 'var(--border-soft)' : 'var(--text-secondary)',
              fontSize: '0.8125rem',
              fontWeight: 'bold',
              cursor: backDisabled ? 'default' : 'pointer',
              transition: 'background 0.12s, color 0.12s',
              lineHeight: 1,
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            {/* 左矢印アイコン */}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M9 2L4 7L9 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            戻る
          </button>
        )}

        {/* 進捗テキスト（戻るボタンがない場合は左寄せ） */}
        <span
          style={{
            flex: 1,
            fontSize: '0.8125rem',
            fontWeight: 'bold',
            color: 'var(--accent-sub)',
            textAlign: onBack ? 'center' : 'left',
          }}
        >
          <span style={{ fontSize: '1.0625rem' }}>{current}</span>
          <span style={{ color: 'var(--border-soft)', margin: '0 3px' }}>/</span>
          <span style={{ color: 'var(--text-muted)', fontWeight: 'normal' }}>{total}</span>
        </span>

        {/* 右端：パーセント（戻るボタンがある場合のみ表示してバランスを取る） */}
        {onBack && (
          <span
            style={{
              flexShrink: 0,
              fontSize: '0.6875rem',
              color: 'var(--text-muted)',
              width: 40,  /* 戻るボタンと左右の幅を揃えて中央テキストが真ん中に来るよう調整 */
              textAlign: 'right',
            }}
          >
            {percent}%
          </span>
        )}
      </div>

      {/* 下段：プログレスバー */}
      <div
        style={{
          width: '100%',
          height: 4,
          background: 'var(--bg-base)',
          borderRadius: 9999,
          overflow: 'hidden',
        }}
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={`${total}問中${current}問目`}
      >
        <div
          style={{
            height: '100%',
            width: `${percent}%`,
            background: 'var(--accent-sub)',
            borderRadius: 9999,
            transition: 'width 0.3s ease-out',
          }}
        />
      </div>
    </div>
  )
}

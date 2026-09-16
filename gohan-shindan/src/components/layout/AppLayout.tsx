/**
 * AppLayout.tsx — アプリ全体のレイアウトラッパー
 *
 * PCでは左右に16キャラクターをランダム配置した背景を表示し、
 * 中央にスマホ幅（480px）のコンテンツを固定する。
 *
 * 背景キャラクターの配置を変えたい場合は
 * BG_CHARACTERS 配列の x / y / size / rotate / opacity を調整してください。
 */

import { gohanTypes } from '../../data/types'

type AppLayoutProps = {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="app-outer">
      <div className="app-bg" aria-hidden="true">
        <BackgroundDecoration />
      </div>
      <main className="app-content" id="main-content">
        {children}
      </main>
    </div>
  )
}

/**
 * 背景に散らすキャラクターの配置定義。
 * side: 'left' | 'right'
 * x: 端からの距離（px）
 * y: 上からの距離（vh）
 * size: 画像サイズ（px）
 * rotate: 回転角度（deg）
 * opacity: 透明度
 * typeIndex: gohanTypes配列のインデックス（0〜15）
 */
const BG_CHARACTERS: {
  side: 'left' | 'right'
  x: number
  y: number
  size: number
  rotate: number
  opacity: number
  typeIndex: number
}[] = [
    // === 左側（8体） ===
    { side: 'left', x: 60, y: 4, size: 120, rotate: -8, opacity: 0.85, typeIndex: 0 },
    { side: 'left', x: 150, y: 14, size: 100, rotate: 5, opacity: 0.80, typeIndex: 2 },
    { side: 'left', x: 50, y: 26, size: 110, rotate: -12, opacity: 0.82, typeIndex: 4 },
    { side: 'left', x: 140, y: 37, size: 95, rotate: 8, opacity: 0.78, typeIndex: 6 },
    { side: 'left', x: 65, y: 50, size: 115, rotate: -5, opacity: 0.83, typeIndex: 8 },
    { side: 'left', x: 155, y: 62, size: 100, rotate: 10, opacity: 0.79, typeIndex: 10 },
    { side: 'left', x: 55, y: 74, size: 105, rotate: -7, opacity: 0.81, typeIndex: 12 },
    { side: 'left', x: 135, y: 86, size: 98, rotate: 6, opacity: 0.78, typeIndex: 14 },

    // === 右側（8体） ===
    { side: 'right', x: 60, y: 8, size: 108, rotate: 7, opacity: 0.82, typeIndex: 1 },
    { side: 'right', x: 150, y: 19, size: 115, rotate: -9, opacity: 0.80, typeIndex: 3 },
    { side: 'right', x: 55, y: 31, size: 102, rotate: 11, opacity: 0.83, typeIndex: 5 },
    { side: 'right', x: 145, y: 43, size: 110, rotate: -6, opacity: 0.79, typeIndex: 7 },
    { side: 'right', x: 70, y: 55, size: 98, rotate: 8, opacity: 0.81, typeIndex: 9 },
    { side: 'right', x: 155, y: 67, size: 112, rotate: -10, opacity: 0.78, typeIndex: 11 },
    { side: 'right', x: 60, y: 78, size: 105, rotate: 5, opacity: 0.82, typeIndex: 13 },
    { side: 'right', x: 140, y: 90, size: 100, rotate: -7, opacity: 0.79, typeIndex: 15 },
  ]

function BackgroundDecoration() {
  return (
    <div
      className="hidden lg:block"
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}
    >
      {BG_CHARACTERS.map((item, i) => {
        const type = gohanTypes[item.typeIndex]
        if (!type) return null

        const posStyle: React.CSSProperties =
          item.side === 'left'
            ? { left: item.x }
            : { right: item.x }

        return (
          <img
            key={i}
            src={type.imagePath}
            alt=""
            style={{
              position: 'absolute',
              top: `${item.y}vh`,
              ...posStyle,
              width: item.size,
              height: item.size,
              objectFit: 'cover',
              borderRadius: '50%',
              opacity: item.opacity,
              transform: `rotate(${item.rotate}deg)`,
              /* 背景がスクロールしてコンテンツと一緒に動くのを防ぐ
                 （fixed にすると iOS で Jank が出るので fixed は使わない） */
              willChange: 'opacity',
            }}
          />
        )
      })}

      {/* ベージュの淡いグラデーションで端をフェードさせ、コンテンツへの境界を自然にする */}
      {/* 左フェード — 端のぼかしとキャラクターが重ならないよう少し広めに */}
      <div
        style={{
          position: 'absolute',
          top: 0, bottom: 0,
          left: 0,
          width: '50px',
          background: 'linear-gradient(to right, var(--bg-base) 0%, transparent 100%)',
        }}
      />
      {/* 右フェード */}
      <div
        style={{
          position: 'absolute',
          top: 0, bottom: 0,
          right: 0,
          width: '50px',
          background: 'linear-gradient(to left, var(--bg-base) 0%, transparent 100%)',
        }}
      />
    </div>
  )
}

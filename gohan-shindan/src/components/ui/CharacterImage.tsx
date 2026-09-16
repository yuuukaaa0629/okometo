/**
 * CharacterImage.tsx — キャラクター画像コンポーネント
 *
 * 正式イラストがあればそれを表示し、
 * なければ食べもの名の頭文字＋淡い水彩風の背景をプレースホルダーとして表示する。
 *
 * 背景は「水色の真円」ではなく、タイプのアクセントカラーを
 * 非常に薄く・ぼかして表現する（水彩にじみ風）。
 *
 * 画像の差し替えは /public/assets/characters/ に
 * 同名のファイルを置くだけでOK。
 */

import { useState } from 'react'

type CharacterImageProps = {
  imagePath: string
  name: string
  accentColor: string   // タイプのテーマカラー（水彩背景の色に使う）
  size?: 'sm' | 'md' | 'lg'
}

const SIZE_MAP = {
  sm: { wrap: 80, font: 32, blur: 24 },
  md: { wrap: 128, font: 52, blur: 40 },
  lg: { wrap: 220, font: 88, blur: 70 },
}

export function CharacterImage({ imagePath, name, accentColor, size = 'lg' }: CharacterImageProps) {
  const [hasError, setHasError] = useState(false)
  const s = SIZE_MAP[size]
  const showPlaceholder = hasError || !imagePath

  if (showPlaceholder) {
    return (
      // 水彩にじみ風プレースホルダー
      // 真円ではなく、filterでぼかした楕円を重ねて「にじみ」を表現する
      <div
        style={{
          width: s.wrap,
          height: s.wrap,
          position: 'relative',
          margin: '0 auto',
        }}
        role="img"
        aria-label={name}
      >
        {/* にじみ背景レイヤー1（大きめ・薄い） */}
        <div
          style={{
            position: 'absolute',
            inset: -s.blur * 0.25,
            borderRadius: '50%',
            background: accentColor,
            opacity: 0.08,
            filter: `blur(${s.blur * 0.9}px)`,
          }}
          aria-hidden="true"
        />
        {/* にじみ背景レイヤー2（少し小さく・やや濃い） */}
        <div
          style={{
            position: 'absolute',
            inset: s.blur * 0.1,
            borderRadius: '50%',
            background: accentColor,
            opacity: 0.12,
            filter: `blur(${s.blur * 0.5}px)`,
          }}
          aria-hidden="true"
        />
        {/* 中央の食べ物テキスト */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: s.font,
            lineHeight: 1,
          }}
          aria-hidden="true"
        >
          🍚
        </div>
      </div>
    )
  }

  return (
    <div
      style={{
        width: s.wrap,
        height: s.wrap,
        position: 'relative',
        margin: '0 auto',
      }}
    >
      {/* 画像後ろのにじみ背景 */}
      <div
        style={{
          position: 'absolute',
          inset: -s.blur * 0.2,
          borderRadius: '50%',
          background: accentColor,
          opacity: 0.1,
          filter: `blur(${s.blur * 0.8}px)`,
        }}
        aria-hidden="true"
      />
      <img
        src={imagePath}
        alt={name}
        style={{
          position: 'relative',
          width: s.wrap,
          height: s.wrap,
          borderRadius: '50%',
          objectFit: 'cover',
          display: 'block',
        }}
        onError={() => setHasError(true)}
        loading="lazy"
      />
    </div>
  )
}

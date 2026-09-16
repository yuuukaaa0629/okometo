/** 保存・シェア用の正方形結果カード */
import { forwardRef } from 'react'
import type { GohanType } from '../../data/types'
import type { AllAxisScores } from '../../logic/scoring'
import { CONFIG } from '../../data/config'

type ResultCardProps = {
  gohanType: GohanType
  axisScores?: AllAxisScores
}

const axisLabels = [
  { axis: 'E_I' as const, left: 'みんなでわいわい', right: 'ひとりでじっくり' },
  { axis: 'S_N' as const, left: '目の前をしっかり', right: '想像がふくらむ' },
  { axis: 'T_F' as const, left: '筋道きっちり', right: '気持ちほっこり' },
  { axis: 'J_P' as const, left: '段取りよく', right: '気分でアレンジ' },
]

export const ResultCard = forwardRef<HTMLDivElement, ResultCardProps>(
  ({ gohanType, axisScores }, ref) => (
    <div
      ref={ref}
      style={{
        boxSizing: 'border-box', width: 540, height: 675, padding: '24px 28px 20px',
        display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden',
        color: '#342D29',
        background: 'linear-gradient(145deg, #FFFCF7 0%, #FFF0E8 62%, #FAE2D6 100%)',
        fontFamily: '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", sans-serif',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, fontSize: 11, fontWeight: 'bold', letterSpacing: '0.08em', color: '#8B7D72' }}>
        <span>ごはんタイプ診断</span>
        <span style={{ color: '#CE4D35' }}>お米とより</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginBottom: 14 }}>
        <img
          src={gohanType.imagePath} alt="" crossOrigin="anonymous" width={154} height={154}
          style={{ display: 'block', width: 154, height: 154, flex: '0 0 154px', objectFit: 'cover', borderRadius: '50%', border: '4px solid rgba(255,255,255,.92)', boxShadow: '0 6px 20px rgba(206,77,53,.2)' }}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ margin: '0 0 7px', fontSize: 13, lineHeight: 1.5, fontWeight: 'bold', color: '#CE4D35' }}>あなたのごはんタイプは</p>
          <p style={{ margin: '0 0 3px', fontSize: 13, lineHeight: 1.5, color: '#6F6259' }}>{gohanType.prefix}</p>
          <h2 style={{ margin: 0, fontSize: 26, lineHeight: 1.3, fontWeight: 'bold' }}>{gohanType.name}</h2>
        </div>
      </div>

      <div style={{ padding: '12px 16px', marginBottom: 13, background: 'rgba(255,255,255,.82)', borderLeft: '4px solid #CE4D35', borderRadius: 10 }}>
        <p style={{ margin: '0 0 4px', fontSize: 10, fontWeight: 'bold', letterSpacing: '0.12em', color: '#CE4D35' }}>あるある</p>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, fontWeight: 'bold' }}>{gohanType.catchphrase}</p>
      </div>

      <div style={{ padding: '0 4px' }}>
        <p style={{ margin: '0 0 4px', fontSize: 10, fontWeight: 'bold', letterSpacing: '0.12em', color: '#8B7D72' }}>どんなタイプ？</p>
        <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.65, color: '#5F554E' }}>{gohanType.description}</p>
      </div>

      {axisScores && (
        <div style={{ marginTop: 16, padding: '14px 16px', background: 'rgba(255,255,255,.72)', borderRadius: 12 }}>
          <p style={{ margin: '0 0 10px', textAlign: 'center', fontSize: 11, fontWeight: 'bold', color: '#6F6259' }}>
            あなたのごはんバランス
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {axisLabels.map(({ axis, left, right }) => {
              const leftPercent = axisScores[axis].aCount * 20
              const rightPercent = axisScores[axis].bCount * 20
              return (
                <div key={axis}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3, fontSize: 9.5, color: '#756960' }}>
                    <span>{left} {leftPercent}%</span>
                    <span>{rightPercent}% {right}</span>
                  </div>
                  <div style={{ display: 'flex', height: 5, overflow: 'hidden', borderRadius: 999, background: '#E8DED2' }}>
                    <div style={{ width: `${leftPercent}%`, background: leftPercent > rightPercent ? '#CE4D35' : '#F0A23B' }} />
                    <div style={{ width: `${rightPercent}%`, background: rightPercent > leftPercent ? '#CE4D35' : '#F0A23B', opacity: 0.75 }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      <div style={{ marginTop: 'auto', paddingTop: 10, textAlign: 'center', fontSize: 10, letterSpacing: '0.03em', color: '#A4968C' }}>{CONFIG.APP_URL}</div>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, border: '3px solid rgba(206,77,53,.28)', pointerEvents: 'none' }} />
    </div>
  )
)

ResultCard.displayName = 'ResultCard'

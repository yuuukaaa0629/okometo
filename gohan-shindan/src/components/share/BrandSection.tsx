/**
 * BrandSection.tsx — お米とより ブランド紹介 + EC CTA
 *
 * 結果画面の下部に表示。「売る前に好きになってもらう」設計。
 * 農業サイト風の濃い緑・農産物ECらしさを抑え、
 * 診断の世界観から自然につながる温かいトーンにする。
 *
 * デザイン方針：
 * - 背景は var(--bg-base) で診断エリアと微差をつけるだけ
 * - 写真エリアは将来の差し替えを前提にしたプレースホルダー
 * - CTAは btn-primary ひとつだけ（コーラルレッド）
 * - 絵文字は極力使わない
 */

import { useAnalytics } from '../analytics/useAnalytics'
import { CONFIG } from '../../data/config'

export function BrandSection() {
  const { trackEvent } = useAnalytics()

  return (
    <section
      style={{
        background: 'var(--bg-base)',
        borderTop: '1px solid var(--border-soft)',
      }}
      aria-labelledby="brand-section-heading"
    >
      {/* ブランドカード */}
      <div
        style={{
          position: 'relative',
          margin: '40px 20px 24px',
          padding: '24px 20px 26px',
          overflow: 'hidden',
          textAlign: 'center',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-soft)',
          borderRadius: 22,
          boxShadow: '0 10px 28px rgba(52, 45, 41, 0.06)',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: 110,
            height: 110,
            borderRadius: '50%',
            top: -55,
            right: -38,
            background: 'rgba(240, 162, 59, 0.12)',
          }}
        />

        <span
          style={{
            position: 'relative',
            display: 'inline-block',
            padding: '5px 12px',
            marginBottom: 10,
            borderRadius: 9999,
            background: 'var(--bg-muted)',
            color: 'var(--accent-main)',
            fontSize: '0.6875rem',
            fontWeight: 'bold',
            letterSpacing: '0.12em',
          }}
        >
          KUMAMOTO · UKI
        </span>

        <img
          src={import.meta.env.BASE_URL + 'assets/okometoyori-logo.webp'}
          alt="お米とより Rice & Field Works"
          width={360}
          height={360}
          style={{
            position: 'relative',
            display: 'block',
            width: 148,
            height: 148,
            margin: '-2px auto 8px',
            objectFit: 'contain',
          }}
        />

        <h2
          id="brand-section-heading"
          style={{
            position: 'relative',
            fontSize: '1.125rem',
            fontWeight: 'bold',
            lineHeight: 1.65,
            color: 'var(--text-primary)',
            marginBottom: 10,
          }}
        >
          つくったのは、<br />お米を育てる家族です。
        </h2>
        <p
          style={{
            position: 'relative',
            fontSize: '0.875rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.8,
            margin: 0,
          }}
        >
          熊本県宇城市の田んぼから。<br />
          家族でお米を育てる<strong style={{ color: 'var(--text-primary)' }}>「お米とより」</strong>です。
        </p>
      </div>

      {/* 写真エリア */}
      <div
        style={{
          margin: '0 24px 24px',
          borderRadius: 12,
          overflow: 'hidden',
          border: '1px solid var(--border-soft)',
        }}
      >
        <img
          src={import.meta.env.BASE_URL + 'assets/human.webp'}
          alt="熊本県宇城市でお米を育てるお米とよりの農家"
          style={{
            width: '100%',
            display: 'block',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* ブランドメッセージ */}
      <div style={{ padding: '0 24px 32px' }}>
        <p
          style={{
            fontSize: '0.875rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.8,
            marginBottom: 24,
          }}
        >
          毎日食べるお米だからこそ、値段だけではなく、
          <strong style={{ color: 'var(--text-primary)' }}>「誰が、どこで、どう作ったのか」</strong>まで
          知って選んでもらえたら。この診断が、そのきっかけになればうれしいです。
        </p>

        {/* CTAコピー */}
        <p
          style={{
            textAlign: 'center',
            fontSize: '1rem',
            fontWeight: 'bold',
            color: 'var(--text-primary)',
            marginBottom: 16,
            lineHeight: 1.6,
          }}
        >
          毎日のごはんを、<br />ちょっと楽しみに。
        </p>

        {/* EC CTA（Lv1: メインボタン） */}
        <button
          className="btn-primary"
          onClick={() => {
            trackEvent('ec_cta_click')
            window.open(CONFIG.EC_URL, '_blank', 'noopener,noreferrer')
          }}
          aria-label="お米とよりのオンラインショップを開く（新しいタブ）"
        >
          お米とよりのお米を見てみる
        </button>

        {/* Instagram リンク（設定時のみ） */}
        {CONFIG.INSTAGRAM_URL && (
          <a
            href={CONFIG.INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              marginTop: 12,
              padding: '12px 20px',
              borderRadius: 9999,
              border: '1.5px solid var(--border-soft)',
              background: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
              fontSize: '0.9375rem',
              fontWeight: 'bold',
              textDecoration: 'none',
              transition: 'background 0.12s, border-color 0.12s',
              WebkitTapHighlightColor: 'transparent',
            }}
            onClick={() => trackEvent('brand_section_view')}
            aria-label="お米とよりのInstagramを開く（新しいタブ）"
          >
            {/* Instagramロゴ（SVG） */}
            <svg
              width="18" height="18" viewBox="0 0 24 24"
              fill="none" xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="12" cy="12" r="4"
                stroke="currentColor" strokeWidth="2" />
              <circle cx="17.5" cy="6.5" r="1"
                fill="currentColor" />
            </svg>
            Instagram を見てみる
            {/* 外部リンクアイコン */}
            <svg
              width="12" height="12" viewBox="0 0 12 12"
              fill="none" xmlns="http://www.w3.org/2000/svg"
              style={{ opacity: 0.45 }}
              aria-hidden="true"
            >
              <path d="M5 2H2a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V7"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M8 1h3v3M11 1 6 6"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        )}
      </div>
    </section>
  )
}

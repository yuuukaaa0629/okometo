/**
 * ShareButton.tsx — SNSシェアボタン（Lv1: メインCTA）
 *
 * Web Share API が使えるデバイス（スマホ）ではネイティブ共有シートを開く。
 * 使えない場合は URL をクリップボードにコピーするフォールバック。
 *
 * ボタンスタイルは btn-primary（コーラルレッドの塗りボタン）。
 * 絵文字は使用しない（世界観を壊さないため）。
 */

import { useState } from 'react'
import { CONFIG } from '../../data/config'
import type { GohanType } from '../../data/types'

type ShareButtonProps = {
  gohanType: GohanType
  onShare?: () => void
}

export function ShareButton({ gohanType, onShare }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)

  const shareText = `私のごはんタイプは「${gohanType.prefix} ${gohanType.name}」でした！\n${gohanType.catchphrase}\n\nあなたも診断してみて👇`
  const shareUrl = `${CONFIG.APP_URL}/result/${gohanType.id}`

  const handleShare = async () => {
    onShare?.()

    if (navigator.share) {
      try {
        await navigator.share({ title: CONFIG.APP_NAME, text: shareText, url: shareUrl })
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          fallbackCopy(shareUrl)
        }
      }
    } else {
      fallbackCopy(shareUrl)
    }
  }

  const fallbackCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      window.prompt('URLをコピーしてください:', text)
    }
  }

  return (
    <button
      className="btn-primary"
      onClick={handleShare}
      aria-label={`${gohanType.name}の結果をSNSでシェアする`}
    >
      {copied ? 'URLをコピーしました' : '結果をシェアする'}
    </button>
  )
}

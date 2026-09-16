/**
 * SaveImageButton.tsx — 結果カード画像の保存ボタン（Lv2: セカンダリ）
 *
 * html2canvas で ResultCard を PNG に変換して保存する。
 *
 * デバイス別の挙動：
 * - Android Chrome / PC : ダウンロード
 * - iOS Safari          : 新しいタブで開く（長押し保存を案内）
 *
 * ボタンスタイルは btn-secondary（生成り背景＋細い枠線）。
 * 絵文字は使用しない。
 */

import { useState } from 'react'
import html2canvas from 'html2canvas'
import type { GohanType } from '../../data/types'

type SaveImageButtonProps = {
  cardRef: React.RefObject<HTMLDivElement | null>
  gohanType: GohanType
  onSave?: () => void
}

export function SaveImageButton({ cardRef, gohanType, onSave }: SaveImageButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false)

  /* iOS Safari かどうかを判定 */
  const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) && !('MSStream' in window)

  const handleSave = async () => {
    if (!cardRef.current || isGenerating) return
    setIsGenerating(true)
    onSave?.()

    try {
      await document.fonts.ready

      // キャラクター画像の読み込み前にキャプチャされるのを防ぐ
      const images = Array.from(cardRef.current.querySelectorAll('img'))
      await Promise.all(
        images.map(async (image) => {
          if (image.complete && image.naturalWidth > 0) return
          await image.decode()
        })
      )

      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
        width: cardRef.current.offsetWidth,
        height: cardRef.current.offsetHeight,
      })
      const dataUrl = canvas.toDataURL('image/png')

      if (isIos) {
        const newTab = window.open()
        if (newTab) {
          newTab.document.write(
            `<img src="${dataUrl}" alt="${gohanType.name}の診断結果" style="max-width:100%;display:block;margin:auto;">`
          )
          newTab.document.title = `${gohanType.name}の診断結果 | ごはんタイプ診断`
        }
      } else {
        const link = document.createElement('a')
        const characterName = gohanType.name.replace(/[\\/:*?"<>|]/g, '')
        link.download = `${characterName}-診断結果.png`
        link.href = dataUrl
        link.click()
      }
    } catch (err) {
      console.error('画像生成に失敗しました:', err)
      alert('画像の生成に失敗しました。もう一度お試しください。')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <button
      className="btn-secondary"
      onClick={handleSave}
      disabled={isGenerating}
      aria-label="診断結果の画像を保存する"
    >
      {isGenerating
        ? '画像を生成中...'
        : isIos
          ? '結果画像を保存する'
          : '結果画像を保存する'}
    </button>
  )
}

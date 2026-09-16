/**
 * useAnalytics.ts — アクセス解析イベント送信フック
 *
 * 現在は console.log のみ（開発確認用）。
 * Google Analytics / GTM 等を導入する際は
 * trackEvent 関数の中に実装を追加してください。
 *
 * 使い方:
 * const { trackEvent } = useAnalytics()
 * trackEvent('quiz_start')
 * trackEvent('quiz_complete', { typeId: 'INFJ' })
 */

type EventName =
  | 'page_view_top'
  | 'quiz_start'
  | 'quiz_question'
  | 'quiz_complete'
  | 'result_share_click'
  | 'result_save_click'
  | 'quiz_restart'
  | 'brand_section_view'
  | 'ec_cta_click'

type EventParams = Record<string, string | number | boolean>

export function useAnalytics() {
  const trackEvent = (name: EventName, params?: EventParams) => {
    // 開発中はコンソールに出力
    if (import.meta.env.DEV) {
      console.log(`[Analytics] ${name}`, params ?? '')
    }

    // TODO: Google Analytics 4 を導入する場合はここに追加
    // 例:
    // if (typeof window.gtag === 'function') {
    //   window.gtag('event', name, params)
    // }

    // TODO: GTM を導入する場合はここに追加
    // 例:
    // window.dataLayer?.push({ event: name, ...params })
  }

  return { trackEvent }
}

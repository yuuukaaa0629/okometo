/**
 * App.tsx — ルーティングと画面切り替えの中心
 *
 * phase（フェーズ）に応じて表示する画面を切り替える。
 *
 * ルーティング:
 * /              → 通常の診断フロー（top→instruction→quiz→result）
 * /result/:typeId → SNSシェアリンクからの直接アクセス（結果画面を直接表示）
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { TopPage } from './pages/TopPage'
import { InstructionPage } from './pages/InstructionPage'
import { QuizPage } from './pages/QuizPage'
import { ResultPage } from './pages/ResultPage'
import { useQuizStore } from './store/quizStore'

/**
 * 通常の診断フロー画面
 * quizStore の phase に応じて表示する画面を切り替える
 */
function DiagnosisFlow() {
  const phase = useQuizStore((s) => s.phase)

  switch (phase) {
    case 'top':
      return <TopPage />
    case 'instruction':
      return <InstructionPage />
    case 'quiz':
      return <QuizPage />
    case 'result':
      return <ResultPage />
    default:
      return <TopPage />
  }
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppLayout>
        <Routes>
          {/* SNSシェアリンクからの直接アクセス */}
          <Route path="/result/:typeId" element={<ResultPage />} />

          {/* 通常の診断フロー（フェーズで切り替え） */}
          <Route path="/*" element={<DiagnosisFlow />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  )
}

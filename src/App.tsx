import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Overview } from './pages/Overview'
import { YouTubeAnalytics } from './pages/YouTubeAnalytics'
import { WebStoreAnalytics } from './pages/WebStoreAnalytics'
import { CombinedAnalytics } from './pages/CombinedAnalytics'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Overview />} />
        <Route path="youtube" element={<YouTubeAnalytics />} />
        <Route path="store" element={<WebStoreAnalytics />} />
        <Route path="combined" element={<CombinedAnalytics />} />
      </Route>
    </Routes>
  )
}

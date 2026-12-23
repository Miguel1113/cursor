import { Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import Layout from './components/layout/Layout'
import ErrorBoundary from './components/ui/ErrorBoundary'
import HomePage from './pages/HomePage'
import ProjectPage from './pages/ProjectPage'
import ClubRegistrationPage from './pages/ClubRegistrationPage'
import PlayersPage from './pages/PlayersPage'
import NewsPage from './pages/NewsPage'
import NewsArticlePage from './pages/NewsArticlePage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ErrorBoundary>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="proyecto" element={<ProjectPage />} />
            <Route path="registro-club" element={<ClubRegistrationPage />} />
            <Route path="futbolistas" element={<PlayersPage />} />
            <Route path="noticias" element={<NewsPage />} />
            <Route path="noticias/:slug" element={<NewsArticlePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </ErrorBoundary>
    </MotionConfig>
  )
}

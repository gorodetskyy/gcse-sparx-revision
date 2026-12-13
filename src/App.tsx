import { useEffect, useState } from 'react'
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useMatch,
} from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { SettingsModal } from './components/SettingsModal'
import { UsernameModal } from './components/UsernameModal'
import { ProgressProvider } from './context/ProgressContext'
import { useProgress } from './context/progressStore'
import { getSubjectById } from './data/subjects'
import { QuizSessionPage } from './pages/QuizSessionPage'
import { SubjectHubPage } from './pages/SubjectHubPage'
import { SubjectMapPage } from './pages/SubjectMapPage'

function AppShell() {
  const { username } = useProgress()
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [profileModalOpen, setProfileModalOpen] = useState(false)
  const location = useLocation()
  const subjectMatch = useMatch('/subject/:subjectId/*')
  const activeSubject = subjectMatch?.params.subjectId
    ? getSubjectById(subjectMatch.params.subjectId)
    : undefined

  // Scroll cleanly to top on route navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname])

  const mustChooseUsername = !username

  return (
    <div className="min-h-screen bg-[#F4F6FA] text-slate-900 dark:bg-[#0D1321] dark:text-slate-100">
      <Navbar
        activeSubject={activeSubject}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenProfileSwitcher={() => setProfileModalOpen(true)}
      />

      <Routes>
        <Route path="/" element={<SubjectHubPage />} />
        <Route path="/subject/:subjectId" element={<SubjectMapPage />} />
        <Route
          path="/subject/:subjectId/practice/:topicId"
          element={<QuizSessionPage mode="practice" />}
        />
        <Route
          path="/subject/:subjectId/recall"
          element={<QuizSessionPage mode="recall" />}
        />
        <Route
          path="/subject/:subjectId/review"
          element={<QuizSessionPage mode="review-mistakes" />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onSwitchProfile={() => setProfileModalOpen(true)}
      />

      <UsernameModal
        open={mustChooseUsername || profileModalOpen}
        canDismiss={!mustChooseUsername}
        onClose={() => setProfileModalOpen(false)}
      />
    </div>
  )
}

export default function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <AppShell />
      </HashRouter>
    </ProgressProvider>
  )
}

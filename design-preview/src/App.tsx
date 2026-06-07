import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { DesignNavigator } from './components/DesignNavigator'
import { DesignSystem } from './screens/DesignSystem'
import { Landing } from './screens/Landing'
import { SignUp, SignIn } from './screens/Auth'
import { OnboardingStep1, OnboardingStep2, OnboardingStep3, OnboardingComplete } from './screens/Onboarding'
import { Dashboard } from './screens/Dashboard'
import { NewJobStep1, NewJobStep2, NewJobStep3, NewJobStep4 } from './screens/NewJob'
import { JobDetail } from './screens/JobDetail'
import { ClipEditor } from './screens/ClipEditor'
import { Analytics } from './screens/Analytics'
import { Team } from './screens/Team'
import { Billing } from './screens/Billing'
import { Settings } from './screens/Settings'
import { MobileDashboard, MobileNewJob, MobileJobMonitor, MobileNotifications } from './screens/Mobile'

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
  }, [theme])

  return (
    <BrowserRouter>
      <DesignNavigator theme={theme} onThemeChange={setTheme} />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/design-system" element={<DesignSystem />} />

        <Route path="/auth/signup" element={<SignUp />} />
        <Route path="/auth/signin" element={<SignIn />} />

        <Route path="/onboarding/1" element={<OnboardingStep1 />} />
        <Route path="/onboarding/2" element={<OnboardingStep2 />} />
        <Route path="/onboarding/3" element={<OnboardingStep3 />} />
        <Route path="/onboarding/complete" element={<OnboardingComplete />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/projects" element={<Dashboard />} />
        <Route path="/languages" element={<Dashboard />} />
        <Route path="/voiceover" element={<Dashboard />} />
        <Route path="/clips" element={<ClipEditor />} />
        <Route path="/api" element={<Settings />} />

        <Route path="/new-job" element={<NewJobStep1 />} />
        <Route path="/new-job/configure" element={<NewJobStep2 />} />
        <Route path="/new-job/voice" element={<NewJobStep3 />} />
        <Route path="/new-job/review" element={<NewJobStep4 />} />

        <Route path="/job/:id" element={<JobDetail />} />
        <Route path="/clips/editor" element={<ClipEditor />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/team" element={<Team />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/settings" element={<Settings />} />

        <Route path="/mobile/dashboard" element={<MobileDashboard />} />
        <Route path="/mobile/new-job" element={<MobileNewJob />} />
        <Route path="/mobile/job" element={<MobileJobMonitor />} />
        <Route path="/mobile/notifications" element={<MobileNotifications />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

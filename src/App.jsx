import React, { useState } from 'react'
import LandingPage from './components/LandingPage'
import ResumeBuilder from './components/ResumeBuilder'
import TransitionPage from './components/TransitionPage'

function App() {
  const [currentView, setCurrentView] = useState('landing')
  const [showTransition, setShowTransition] = useState(false)

  const handleStartJourney = () => {
    setShowTransition(true)
  }

  const handleTransitionComplete = () => {
    setShowTransition(false)
    setCurrentView('resume-builder')
  }

  if (showTransition) {
    return <TransitionPage onComplete={handleTransitionComplete} />
  }

  if (currentView === 'resume-builder') {
    return <ResumeBuilder onBack={() => setCurrentView('landing')} />
  }

  return <LandingPage onStartJourney={handleStartJourney} />
}

export default App


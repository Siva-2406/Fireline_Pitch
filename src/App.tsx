import { PresentationShell } from './components/PresentationShell'
import { usePresentationNavigation } from './hooks/usePresentationNavigation'
import { ClosingSection } from './sections/ClosingSection'
import { CoordinationSection } from './sections/CoordinationSection'
import { EvaluationSection } from './sections/EvaluationSection'
import { HandoffSection } from './sections/HandoffSection'
import { IntelligenceSection } from './sections/IntelligenceSection'
import { IntroductionSection } from './sections/IntroductionSection'
import { OpeningSection } from './sections/OpeningSection'
import { ProblemSection } from './sections/ProblemSection'
import { SimulationSection } from './sections/SimulationSection'

export function App() {
  const {
    hasStarted,
    currentIndex,
    direction,
    isPaused,
    isFullscreen,
    totalSections,
    currentSection,
    startPresentation,
    nextSection,
    prevSection,
    goToSection,
    togglePause,
    toggleFullscreen,
  } = usePresentationNavigation()

  const renderSection = () => {
    switch (currentSection.id) {
      case 'opening':
        return <OpeningSection isPaused={isPaused} />
      case 'problem':
        return <ProblemSection isPaused={isPaused} />
      case 'introduction':
        return <IntroductionSection isPaused={isPaused} />
      case 'simulation':
        return <SimulationSection isPaused={isPaused} />
      case 'intelligence':
        return <IntelligenceSection isPaused={isPaused} />
      case 'coordination':
        return <CoordinationSection isPaused={isPaused} />
      case 'evaluation':
        return <EvaluationSection />
      case 'handoff':
        return <HandoffSection isPaused={isPaused} onContinueToClosing={nextSection} />
      case 'closing':
        return <ClosingSection />
      default:
        return <OpeningSection isPaused={isPaused} />
    }
  }

  return (
    <PresentationShell
      hasStarted={hasStarted}
      currentIndex={currentIndex}
      direction={direction}
      totalSections={totalSections}
      currentSection={currentSection}
      isPaused={isPaused}
      isFullscreen={isFullscreen}
      onStart={startPresentation}
      onPrev={prevSection}
      onNext={nextSection}
      onSelectSection={goToSection}
      onTogglePause={togglePause}
      onToggleFullscreen={toggleFullscreen}
    >
      {renderSection()}
    </PresentationShell>
  )
}

export default App

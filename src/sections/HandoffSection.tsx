import { HandoffScreen } from '../components/HandoffScreen'

interface HandoffSectionProps {
  isPaused: boolean
  onContinueToClosing: () => void
}

export function HandoffSection({ isPaused, onContinueToClosing }: HandoffSectionProps) {
  return <HandoffScreen isPaused={isPaused} onContinueToClosing={onContinueToClosing} />
}

import { OpeningSequence } from '../components/OpeningSequence'

interface OpeningSectionProps {
  isPaused: boolean
}

export function OpeningSection({ isPaused }: OpeningSectionProps) {
  return <OpeningSequence isPaused={isPaused} />
}

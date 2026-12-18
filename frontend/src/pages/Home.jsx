import { HeroSection } from '../components/home/HeroSection'
import { AboutSection } from '../components/home/AboutSection'
import { PredictionForm } from '../components/prediction/PredictionForm'
import { usePrediction } from '../hooks/usePrediction'

export function Home() {
  const prediction = usePrediction()

  return (
    <>
      <HeroSection />
      <PredictionForm prediction={prediction} />
      <AboutSection />
    </>
  )
}

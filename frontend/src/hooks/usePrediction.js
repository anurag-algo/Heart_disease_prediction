import { useCallback, useState } from 'react'
import { predictHeartDisease } from '../services/predictionService'

export function usePrediction() {
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const predict = useCallback(async (patient) => {
    setIsLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await predictHeartDisease(patient)
      if (
        response?.success !== true ||
        (response.prediction !== 0 && response.prediction !== 1)
      ) {
        throw new Error('The API returned an unexpected response format.')
      }
      setResult(response)
      return true
    } catch (requestError) {
      setError(requestError.message || 'Unable to complete the prediction.')
      return false
    } finally {
      setIsLoading(false)
    }
  }, [])

  const resetPrediction = useCallback(() => {
    setResult(null)
    setError('')
  }, [])

  return { result, error, isLoading, predict, resetPrediction }
}

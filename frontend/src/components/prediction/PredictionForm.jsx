import { useState } from 'react'
import { RotateCcw, Stethoscope } from 'lucide-react'
import { initialFormValues, selectOptions } from '../../constants/formOptions'
import { validateForm } from '../../utils/validation'
import { Button } from '../common/Button'
import { FormField } from './FormField'
import { PredictionLoader } from './PredictionLoader'
import { PredictionResult } from './PredictionResult'

export function PredictionForm({ prediction }) {
  const [values, setValues] = useState(initialFormValues)
  const [errors, setErrors] = useState({})

  const updateField = (event) => {
    const { name, value } = event.target
    setValues((current) => ({
      ...current,
      [name]: ['fasting_bs'].includes(name) ? Number(value) : value,
    }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const resetForm = () => {
    setValues(initialFormValues)
    setErrors({})
    prediction.resetPrediction()
  }

  const submit = async (event) => {
    event.preventDefault()
    const nextErrors = validateForm(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    await prediction.predict({
      ...values,
      age: Number(values.age),
      resting_bp: Number(values.resting_bp),
      cholesterol: Number(values.cholesterol),
      fasting_bs: Number(values.fasting_bs),
      max_hr: Number(values.max_hr),
      oldpeak: Number(values.oldpeak),
    })
  }

  return (
    <section id="prediction" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-teal-700">Prediction tool</p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Patient information</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Enter sample values to explore the model output. These starting values are for demonstration only and are not medical recommendations.
          </p>
        </div>

        <form onSubmit={submit} noValidate className="mt-10 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_18px_55px_-35px_rgba(15,23,42,0.35)]">
          <div className="grid lg:grid-cols-3">
            <Group title="Personal information" description="Basic patient details">
              <FormField name="age" label="Age" description="Age in years" value={values.age} onChange={updateField} error={errors.age} min={18} max={100} step={1} />
              <FormField name="sex" label="Sex" description="Recorded sex category" type="select" value={values.sex} onChange={updateField} options={selectOptions.sex} />
            </Group>

            <Group title="Clinical measurements" description="Core health measurements">
              <FormField name="resting_bp" label="Resting blood pressure" description="Resting systolic measurement" unit="mmHg" value={values.resting_bp} onChange={updateField} error={errors.resting_bp} min={80} max={200} step={1} />
              <FormField name="cholesterol" label="Cholesterol" description="Serum cholesterol" unit="mg/dL" value={values.cholesterol} onChange={updateField} error={errors.cholesterol} min={100} max={600} step={1} />
              <FormField name="fasting_bs" label="Fasting blood sugar" description="Fasting blood sugar over 120 mg/dL" type="select" value={values.fasting_bs} onChange={updateField} options={selectOptions.fasting_bs} />
              <FormField name="max_hr" label="Maximum heart rate" description="Highest heart rate achieved" unit="bpm" value={values.max_hr} onChange={updateField} error={errors.max_hr} min={60} max={220} step={1} />
            </Group>

            <Group title="Heart indicators" description="Additional model inputs">
              <FormField name="chest_pain" label="Chest pain type" description="Chest pain category" type="select" value={values.chest_pain} onChange={updateField} options={selectOptions.chest_pain} />
              <FormField name="resting_ecg" label="Resting ECG" description="Resting electrocardiogram result" type="select" value={values.resting_ecg} onChange={updateField} options={selectOptions.resting_ecg} />
              <FormField name="exercise_angina" label="Exercise-induced angina" description="Chest pain triggered by exercise" type="select" value={values.exercise_angina} onChange={updateField} options={selectOptions.exercise_angina} />
              <FormField name="oldpeak" label="Oldpeak" description="ST depression induced by exercise" value={values.oldpeak} onChange={updateField} error={errors.oldpeak} min={0} max={6} step={0.1} />
              <FormField name="st_slope" label="ST slope" description="Slope of the peak exercise ST segment" type="select" value={values.st_slope} onChange={updateField} options={selectOptions.st_slope} />
            </Group>
          </div>

          <div className="border-t border-slate-200 bg-slate-50/70 px-5 py-5 sm:px-7">
            {prediction.error && (
              <p role="alert" className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                {prediction.error}
              </p>
            )}
            {prediction.isLoading && <PredictionLoader />}
            <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button variant="secondary" onClick={resetForm} disabled={prediction.isLoading}>
                <RotateCcw size={16} aria-hidden="true" />
                Reset form
              </Button>
              <Button type="submit" disabled={prediction.isLoading}>
                <Stethoscope size={17} aria-hidden="true" />
                {prediction.isLoading ? 'Analyzing...' : 'Predict'}
              </Button>
            </div>
          </div>
        </form>

        {prediction.result && (
          <PredictionResult
            result={prediction.result}
            onReset={resetForm}
          />
        )}
      </div>
    </section>
  )
}

function Group({ title, description, children }) {
  return (
    <div className="border-b border-slate-200 p-5 sm:p-7 lg:border-b-0 lg:border-r lg:last:border-r-0">
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-1 text-xs font-medium text-slate-500">{description}</p>
      <div className="mt-6 space-y-5">{children}</div>
    </div>
  )
}

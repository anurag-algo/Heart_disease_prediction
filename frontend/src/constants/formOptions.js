export const initialFormValues = {
  age: 45,
  sex: 'M',
  chest_pain: 'ATA',
  resting_bp: 130,
  cholesterol: 240,
  fasting_bs: 0,
  resting_ecg: 'Normal',
  max_hr: 150,
  exercise_angina: 'N',
  oldpeak: 1.0,
  st_slope: 'Up',
}

export const selectOptions = {
  sex: [
    { value: 'M', label: 'Male (M)' },
    { value: 'F', label: 'Female (F)' },
  ],
  chest_pain: [
    { value: 'ATA', label: 'Atypical angina (ATA)' },
    { value: 'NAP', label: 'Non-anginal pain (NAP)' },
    { value: 'TA', label: 'Typical angina (TA)' },
    { value: 'ASY', label: 'Asymptomatic (ASY)' },
  ],
  fasting_bs: [
    { value: 0, label: 'No (0)' },
    { value: 1, label: 'Yes (1)' },
  ],
  resting_ecg: [
    { value: 'Normal', label: 'Normal' },
    { value: 'ST', label: 'ST abnormality (ST)' },
    { value: 'LVH', label: 'LV hypertrophy (LVH)' },
  ],
  exercise_angina: [
    { value: 'N', label: 'No (N)' },
    { value: 'Y', label: 'Yes (Y)' },
  ],
  st_slope: [
    { value: 'Up', label: 'Up' },
    { value: 'Flat', label: 'Flat' },
    { value: 'Down', label: 'Down' },
  ],
}

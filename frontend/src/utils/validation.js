const rules = {
  age: [18, 100],
  resting_bp: [80, 200],
  cholesterol: [100, 600],
  max_hr: [60, 220],
  oldpeak: [0, 6],
}

export function validateForm(values) {
  const errors = {}

  Object.entries(rules).forEach(([name, [minimum, maximum]]) => {
    const rawValue = values[name]
    if (rawValue === '' || rawValue === null || rawValue === undefined) {
      errors[name] = 'This field is required.'
      return
    }

    const value = Number(rawValue)
    if (!Number.isFinite(value) || value < minimum || value > maximum) {
      errors[name] = `Enter a value from ${minimum} to ${maximum}.`
    }
  })

  return errors
}

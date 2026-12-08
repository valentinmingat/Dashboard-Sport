export const SESSION_TYPES = [
  'Jambes',
  'Pecs / Épaules / Triceps',
  'Pole',
  'Biceps / Dos / Abdos',
  'Autre',
  'Repos',
]

// Names shown in the app. Entries and séances keep the values above, so data
// and backups saved before a rename still match their session type.
const SESSION_LABELS = {
  'Jambes': 'Jambes / Abdos',
  'Biceps / Dos / Abdos': 'Biceps / Dos',
}

export const sessionLabel = (type) => SESSION_LABELS[type] ?? type

export const RESULTS = ['Bon', 'Neutre', 'Mauvais']

// A blank account has no weight goal until one is entered in Réglages.
export const EMPTY_WEIGHT = { startDate: '', startWeight: '', goalDate: '', goalWeight: '', unit: 'kg', logs: [] }

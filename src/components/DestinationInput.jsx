import { useState } from 'react'
import styles from './DestinationInput.module.css'

const TRIP_PURPOSES = [
  { id: 'medical', label: 'Medical appointment' },
  { id: 'restaurant', label: 'Restaurant / event' },
  { id: 'shopping', label: 'Shopping' },
  { id: 'other', label: 'Other' },
]

function LoadingSkeleton() {
  return (
    <div className={styles.skeleton} aria-label="Loading parking options" role="status">
      <div className={styles.skeletonHeader} />
      <div className={styles.skeletonRow} />
      <div className={styles.skeletonRow} style={{ width: '75%' }} />
      <div className={styles.skeletonRow} style={{ width: '85%' }} />
      <span className={styles.skeletonSrText}>Finding parking options…</span>
    </div>
  )
}

export default function DestinationInput() {
  const [destination, setDestination] = useState('')
  const [tripPurpose, setTripPurpose] = useState(null)
  const [adaParking, setAdaParking] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!destination.trim()) {
      setError('Please enter a destination.')
      return
    }
    if (!tripPurpose) {
      setError('Please select a trip purpose.')
      return
    }
    setError('')
    console.log({ destination: destination.trim(), tripPurpose, adaParking })
    setLoading(true)
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <rect width="28" height="28" rx="8" fill="white" fillOpacity="0.15" />
              <text x="6" y="21" fontSize="18" fontFamily="Inter, sans-serif" fontWeight="700" fill="white">P</text>
            </svg>
            <span className={styles.logoText}>ParkEasy</span>
          </div>
          <p className={styles.tagline}>Know where you're parking before you leave.</p>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.card}>
          {loading ? (
            <LoadingSkeleton />
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className={styles.fieldGroup}>
                <label className={styles.label} htmlFor="destination">
                  Where are you headed?
                </label>
                <div className={styles.searchWrapper}>
                  <svg className={styles.searchIcon} width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <circle cx="8.5" cy="8.5" r="5.5" stroke="#6b8f71" strokeWidth="1.75" />
                    <path d="M13 13l3.5 3.5" stroke="#6b8f71" strokeWidth="1.75" strokeLinecap="round" />
                  </svg>
                  <input
                    id="destination"
                    type="text"
                    className={styles.input}
                    placeholder="Enter address or place name"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    autoComplete="off"
                    aria-describedby={error ? 'form-error' : undefined}
                  />
                </div>
              </div>

              <fieldset className={styles.fieldGroup}>
                <legend className={styles.label}>What's the trip for?</legend>
                <div className={styles.pills}>
                  {TRIP_PURPOSES.map(({ id, label }) => (
                    <button
                      key={id}
                      type="button"
                      className={`${styles.pill} ${tripPurpose === id ? styles.pillActive : ''}`}
                      onClick={() => setTripPurpose(id)}
                      aria-pressed={tripPurpose === id}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className={styles.fieldGroup}>
                <div className={styles.toggleRow}>
                  <div className={styles.toggleInfo}>
                    <span className={styles.label} id="ada-label">Needs accessible parking (ADA)</span>
                    <span className={styles.toggleHint}>
                      {adaParking ? 'Showing ADA-accessible spots only' : 'Showing all parking spots'}
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={adaParking}
                    aria-labelledby="ada-label"
                    className={`${styles.toggle} ${adaParking ? styles.toggleOn : ''}`}
                    onClick={() => setAdaParking((v) => !v)}
                  >
                    <span className={styles.toggleThumb} />
                    <span className={styles.srOnly}>{adaParking ? 'On' : 'Off'}</span>
                  </button>
                </div>
              </div>

              {error && (
                <p id="form-error" className={styles.error} role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className={styles.cta}>
                Find parking
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  )
}

import './App.css'
import mobileReference from './assets/mob.jpeg'

const registrationFields = [
  { placeholder: 'First Name', type: 'text', icon: 'user', autoComplete: 'given-name' },
  { placeholder: 'Middle Name', type: 'text', icon: 'user', autoComplete: 'additional-name' },
  { placeholder: 'Last Name', type: 'text', icon: 'user', autoComplete: 'family-name' },
  { placeholder: 'Password', type: 'password', icon: 'lock', autoComplete: 'new-password' },
  { placeholder: 'Confirm Password', type: 'password', icon: 'lock', autoComplete: 'new-password' },
]

function Icon({ name }) {
  const props = {
    className: 'icon',
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    stroke: 'currentColor',
    strokeWidth: '1.9',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  switch (name) {
    case 'user':
      return (
        <svg {...props}>
          <path d="M12 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8Z" />
          <path d="M4.5 20.25a7.5 7.5 0 0 1 15 0" />
        </svg>
      )
    case 'lock':
      return (
        <svg {...props}>
          <rect x="5" y="10" width="14" height="10" rx="2.5" />
          <path d="M8 10V7.75a4 4 0 1 1 8 0V10" />
        </svg>
      )
    case 'eye':
      return (
        <svg {...props}>
          <path d="M2.5 12s3.5-6 9.5-6s9.5 6 9.5 6s-3.5 6-9.5 6s-9.5-6-9.5-6Z" />
          <circle cx="12" cy="12" r="2.75" />
        </svg>
      )
    default:
      return null
  }
}

function BrandLogo() {
  return (
    <svg className="brand-logo" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="32" cy="32" r="29" fill="#101010" />
      <path
        d="M19 23C19 14.7 24.6 10 32 10C39.4 10 45 14.7 45 23V37C45 45.4 39.4 50 32 50C24.6 50 19 45.4 19 37V23Z"
        stroke="#8CD654"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M24 19.5C24 16.3 26.2 13.8 29 13M40 19.5C40 16.3 37.8 13.8 35 13"
        stroke="#64D0DA"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M24.5 28.5C24.5 22.6 27.8 19 32 19C36.2 19 39.5 22.6 39.5 28.5V35.5" stroke="#64D0DA" strokeWidth="2" strokeLinecap="round" />
      <path d="M27.5 24.5H27.6M36.4 24.5H36.5" stroke="#64D0DA" strokeWidth="3" strokeLinecap="round" />
      <path d="M28 36C29.5 37.6 31 38.3 32.9 38.3C34.8 38.3 36.4 37.5 37.8 36" stroke="#8CD654" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M44.3 37.7C46.8 34.2 52.2 35.2 52.2 39.8C52.2 44.8 44.3 48.8 44.3 48.8C44.3 48.8 36.5 44.8 36.5 39.8C36.5 35.2 41.8 34.2 44.3 37.7Z"
        fill="#F23563"
      />
      <path d="M38.7 42.5H42.1L43.8 39.6L46 45L47.4 42.5H50.2" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function App() {
  return (
    <main className="auth-page">
      <section className="scene-frame">
        <div className="scene-backdrop" aria-hidden="true"></div>
        <div className="corner-shape corner-top-left" aria-hidden="true"></div>
        <div className="corner-shape corner-bottom-right" aria-hidden="true"></div>
        <div className="side-shade" aria-hidden="true"></div>

        <header className="brand-row">
          <BrandLogo />
          <div className="brand-copy">
            <p className="brand-title">Beaver</p>
            <p className="brand-subtitle">HealthAI</p>
          </div>
        </header>

        <div className="content-layout">
          <section className="art-panel" aria-hidden="true">
            <img src={mobileReference} className="mobile-art" alt="" />
          </section>

          <section className="form-panel" aria-label="Account registration form">
            <div className="form-card">
              <h1>Create an Account</h1>
              <p>Create your account to get started</p>

              <form>
                {registrationFields.map(({ placeholder, type, icon, autoComplete }) => (
                  <label className="input-row" key={placeholder}>
                    <span className="field-icon">
                      <Icon name={icon} />
                    </span>
                    <input type={type} placeholder={placeholder} autoComplete={autoComplete} aria-label={placeholder} />
                    {type === 'password' ? (
                      <span className="field-action">
                        <Icon name="eye" />
                      </span>
                    ) : null}
                  </label>
                ))}

                <button type="button">Register</button>
              </form>

              <p className="login-copy">
                Or Already have an account? <a href="#">Log in</a>
              </p>
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}

export default App

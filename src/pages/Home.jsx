import { DownloadButton } from '../components/Header'
import { REPO, src } from '../links'

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Limits />
      <Install />
    </>
  )
}

const traffic = [
  {
    item: 'Receipt photos',
    value: 'read on the phone',
    file: 'lib/src/presentation/screens/transactions/receipt_scan_screen.dart',
  },
  {
    item: 'Gmail, if you connect it',
    value: 'fetched from Google',
    file: 'lib/src/services/email_service.dart',
  },
  {
    item: 'Exchange rates',
    value: 'open.er-api.com',
    file: 'lib/src/services/currency_api_service.dart',
  },
  {
    item: 'Intro animations',
    value: 'lottie.host',
    file: 'lib/src/presentation/screens/onboarding/onboarding_screen.dart',
  },
  {
    item: 'App font',
    value: 'Google Fonts',
    file: 'lib/src/core/theme/app_theme.dart',
  },
  {
    item: 'ML Kit diagnostics',
    value: 'sent to Google',
    href: 'https://developers.google.com/ml-kit/android-data-disclosure',
  },
  {
    item: 'Android backup, if on',
    value: 'may copy app data',
    file: 'android/app/src/main/AndroidManifest.xml',
  },
]

function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <h1>Scan receipts and track subscriptions on your phone.</h1>
          <p className="lead">
            PennyPilot is a free, open-source budget app for Android. It has no
            server of its own and never asks for your bank login.
          </p>
          <div className="actions">
            <DownloadButton />
            <a href={REPO}>Read the source</a>
          </div>
          <p className="note">
            It is an alpha. Check <a href="#limits">what doesn’t work yet</a> before
            you rely on it.
          </p>
        </div>

        <figure className="receipt">
          <figcaption>
            <h2>What goes over the network</h2>
            <p>Each line links to where you can check it.</p>
          </figcaption>
          <dl>
            {traffic.map((row) => (
              <div key={row.item}>
                <dt>
                  <a href={row.href ?? src(row.file)}>{row.item}</a>
                </dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="total">
            <span>PennyPilot servers</span>
            <span>none</span>
          </p>
        </figure>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section id="features" className="section">
      <div className="wrap">
        <div className="feature">
          <div>
            <h2>Receipts</h2>
            <p>
              Take a photo or pick one from your gallery. PennyPilot reads the
              merchant, date and total, and shows them to you before you import
              the transaction.
            </p>
            <p>
              The text recognition covers Latin script only, so a receipt printed
              in Greek won’t read properly.
            </p>
            <h2>Gmail</h2>
            <p>
              You can also connect a Gmail account with read-only access.
              PennyPilot looks for receipts in your mail and parses them on the
              phone. Local-only mode turns this scan off.
            </p>
          </div>
          <Shot
            file="app-transactions.png"
            width="720"
            height="810"
            alt="Transactions screen with income, expenses and net totals above two dated entries"
          />
        </div>

        <div className="feature flip">
          <div>
            <h2>Subscriptions</h2>
            <p>
              After an email scan, PennyPilot groups charges that repeat and
              estimates the next renewal date. A price rise of more than 10% gets
              flagged. You can add a subscription by hand too.
            </p>
            <p>
              The list shows what you pay each month and what that adds up to
              over a year.
            </p>
          </div>
          <Shot
            file="app-subscriptions.png"
            width="720"
            height="1050"
            alt="Subscriptions screen showing monthly spend, projected annual cost and a Netflix entry"
          />
        </div>
      </div>
    </section>
  )
}

function Shot({ file, alt, width, height }) {
  return (
    <figure className="shot">
      <img src={`/assets/${file}`} alt={alt} width={width} height={height} loading="lazy" />
      <figcaption>Screenshot with sample data</figcaption>
    </figure>
  )
}

const limits = [
  ['App lock', 'There is a biometric switch in settings, but the app does not yet ask for your fingerprint when it opens.'],
  ['Encryption', 'The database is not encrypted. It relies on Android keeping each app’s files private.'],
  ['Sync', 'There is no way to sync between devices.'],
  ['Budgets', 'You cannot set a monthly budget yet, so the safe-to-spend card has no number to show.'],
  ['CSV export', 'The export reads a different database from the one your transactions are saved in. Do not count on it as a backup.'],
  ['Renewal reminders', 'The app does not send notifications.'],
]

function Limits() {
  return (
    <section id="limits" className="section tinted">
      <div className="wrap narrow">
        <h2>What doesn’t work yet</h2>
        <dl className="limits">
          {limits.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Install() {
  return (
    <section id="get" className="section">
      <div className="wrap install">
        <div>
          <h2>Install on Android</h2>
          <p>
            Get the APK from the releases page on GitHub. Android will ask you to
            allow installs from your browser the first time.
          </p>
          <DownloadButton />
        </div>
        <div id="source">
          <h2>Build it yourself</h2>
          <p>
            The app is written in Flutter. Before building, add your own{' '}
            <code>android/app/google-services.json</code> and copy{' '}
            <code>secrets.dart.example</code> to <code>secrets.dart</code> in{' '}
            <code>lib/src/config</code>.
          </p>
          <pre><code>{`git clone ${REPO}.git
cd PennyPilot
flutter pub get
dart run build_runner build --delete-conflicting-outputs
flutter gen-l10n
flutter run`}</code></pre>
        </div>
      </div>
    </section>
  )
}

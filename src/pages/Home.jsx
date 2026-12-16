import { DownloadButton } from '../components/Header'
import { REPO, RELEASES, VERSION, src } from '../links'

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
    value: 'processed on device',
    file: 'lib/src/presentation/screens/transactions/receipt_scan_screen.dart',
  },
  {
    item: 'Connected inboxes',
    value: 'Google or Apple',
    file: 'lib/src/services/mail_sources.dart',
  },
  {
    item: 'Exchange rates',
    value: 'open.er-api.com',
    file: 'lib/src/services/currency_api_service.dart',
  },
  {
    item: 'Update checks',
    value: 'GitHub',
    file: 'lib/src/services/update_service.dart',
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
            This guide covers <a href={`${RELEASES}/tag/v${VERSION}`}>v{VERSION}</a>.
            {' '}Check the <a href="#limits">alpha limits</a> before you install.
          </p>
        </div>

        <figure className="receipt">
          <figcaption>
            <h2>What goes over the network</h2>
            <p>Check the source for each entry.</p>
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
              Take a photo or choose one from your gallery. Check the merchant,
              date and total before you save. For a return, switch on <strong>Refund</strong>.
            </p>
            <p>
              If a Greek receipt is hard to read, choose <strong>Greek + English</strong>
              {' '}and tap <strong>Read again</strong>. You can also try a sample receipt
              without adding a purchase.
            </p>
            <h2>Email receipts</h2>
            <p>
              Open <strong>Home → More options → Connect Email</strong>. iCloud
              Mail requires an app-specific password. <a href="#limits">Google
              sign-in can fail</a> in this release.
            </p>
            <p>
              Each scan checks up to 100 matching emails per inbox on your phone.
              Preview up to five new receipts before importing. Local-only mode
              pauses mail scans.
            </p>
            <h2>CSV export</h2>
            <p>
              Choose <strong>Settings → Backups → Export to CSV</strong> to save
              your transactions as a file you can open in a spreadsheet. You
              can’t use it to restore the app.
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
              Add a recurring bill by hand or let PennyPilot look for repeat
              charges after an email import. See estimated renewal dates and
              monthly totals for each currency.
            </p>
            <h2>Monthly budget</h2>
            <p>
              Open <strong>Home → More options → Monthly budget</strong> to set
              a spending limit. Home shows what’s left for the month and estimates
              what you can spend today after expenses and upcoming bills.
            </p>
            <h2>Biometric lock</h2>
            <p>
              Turn on <strong>Biometric Lock</strong> in Privacy &amp; Security.
              On supported phones, Android asks you to unlock PennyPilot when
              you open it or return from the background.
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
      <figcaption>Earlier version with sample data</figcaption>
    </figure>
  )
}

const limits = [
  ['Gmail', 'Google sign-in can fail in this release. If you have 2-Step Verification and Google offers app passwords, choose “Use a Google app password”. Never enter your regular Google password in PennyPilot.'],
  ['Outlook', 'You can’t connect an Outlook account in this release.'],
  ['Email attachments', 'The scanner reads text and HTML in the email body. It skips PDF-only receipts.'],
  ['Renewal reminders', 'You can check renewal dates in the app. PennyPilot doesn’t send reminder notifications.'],
  ['Device sync', 'Transactions don’t sync between devices.'],
  ['Database encryption', 'The biometric lock controls access to the app. PennyPilot relies on Android to protect the database files and doesn’t encrypt them separately.'],
]

function Limits() {
  return (
    <section id="limits" className="section tinted">
      <div className="wrap narrow">
        <h2>Alpha limits</h2>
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
            Clone the release below, then follow the{' '}
            <a href={src('docs/android-setup.md')}>Android setup guide</a> to
            add your own <code>android/app/google-services.json</code> before
            running Flutter.
          </p>
          <pre><code>{`git clone --branch v${VERSION} ${REPO}.git
cd PennyPilot
flutter pub get
flutter run`}</code></pre>
        </div>
      </div>
    </section>
  )
}

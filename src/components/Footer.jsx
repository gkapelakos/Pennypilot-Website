import { REPO } from '../links'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <span>PennyPilot is MIT licensed.</span>
        <a href={REPO}>Source code</a>
        <a href={`${REPO}/issues`}>Report a bug</a>
      </div>
    </footer>
  )
}

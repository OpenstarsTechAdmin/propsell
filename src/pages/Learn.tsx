import Icon from '../components/Icon'

// Recent features from the web app, mobile app and Rahaa.
const FEATURES: [string, string][] = [
  ['Activity summaries', 'Rahaa sums up a day or a week: new leads and properties, leads contacted and closed, and the busiest localities and groups.'],
  ['Hindi and Marathi replies', 'Rahaa replies in the language of the question, including Hindi and Marathi.'],
  ['Answers with sources', 'Every answer from Rahaa lists the records it is based on.'],
  ['Time-aware search', 'Searches understand today, yesterday, aaj and kal, using the time the WhatsApp message was sent.'],
  ['Rate answers', 'Answers can be rated with a thumbs up or down in the web application.'],
  ['SMS sign-in', 'Sign in with a mobile number and a one-time code. No passwords.'],
  ['Voice to fill records', 'Speak the details of a lead or a property and the form fills itself.'],
  ['Property photos', 'Add photos to a property and share them from the mobile app.'],
  ['Broker verification', 'Add a RERA ID, company details and documents to the profile.'],
  ['Stricter matching', 'City, locality, buy or rent, BHK, budget and property type must agree.'],
]

export default function Learn() {
  return (
    <>
      <section className="hero">
        <div className="w c">
          <div className="tag">Learn</div>
          <h1>
            Get started in <span className="h">minutes.</span>
          </h1>
          <p className="lead">
            An account begins with a phone number. WhatsApp is connected from the web application, the groups to be read
            are chosen, and the first matches appear within minutes.
          </p>
        </div>
      </section>

      <section className="g">
        <div className="w">
          <div className="rv">
            <div className="tag">Tutorials</div>
            <h2>Step by step.</h2>
          </div>
          <div className="grid">
            <div className="card rv">
              <div className="ic">
                <Icon name="target" />
              </div>
              <h3>Reading a match card</h3>
              <p>What each field means and what to reply first.</p>
            </div>
            <div className="card rv d1">
              <div className="ic">
                <Icon name="sliders" />
              </div>
              <h3>Area and budget filters</h3>
              <p>Show only the matches that matter.</p>
            </div>
            <div className="card rv d2">
              <div className="ic">
                <Icon name="bot" />
              </div>
              <h3>Three modes</h3>
              <p>Moving between Manual, Semi-auto and Autonomous.</p>
            </div>
            <div className="card rv">
              <div className="ic">
                <Icon name="coins" />
              </div>
              <h3>Tracking tokens</h3>
              <p>Seeing where tokens were used.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="w rv">
          <div className="tag">Release notes</div>
          <h2>What is new.</h2>
          <p className="released">
            Released <time dateTime="2026-12-16">16 December 2026</time>
          </p>
          <ul className="features">
            {FEATURES.map(([title, line]) => (
              <li key={title}>
                <Icon name="check" size={16} />
                <span>
                  <b>{title}</b>
                  {line}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

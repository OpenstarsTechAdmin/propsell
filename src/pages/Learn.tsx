import Icon from '../components/Icon'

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
          <div className="card">
            <h3>[Date] · Version [x.x]</h3>
            <p>What changed and why it matters. Every update is listed by date, newest first.</p>
          </div>
        </div>
      </section>
    </>
  )
}

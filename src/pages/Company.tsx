import { OPENSTARS_URL } from '../lib/app'

export default function Company() {
  return (
    <>
      <section className="hero">
        <div className="w c">
          <div className="tag">Company</div>
          <h1>
            Software for brokers who run on <span className="h">WhatsApp.</span>
          </h1>
          <p className="lead">Propsell reads the groups brokers already use and keeps their deals in one place.</p>
        </div>
      </section>

      <section className="g">
        <div className="w two">
          <div className="rv">
            <div className="tag">Parent company</div>
            <h2>Openstars Private Limited.</h2>
            <p>
              Propsell is a product of Openstars Private Limited, a company building vertical AI for real estate and
              other industries.
            </p>
            <a className="btn o" href={OPENSTARS_URL} target="_blank" rel="noreferrer">
              Learn more about Openstars
            </a>
          </div>
        </div>
      </section>

      <section>
        <div className="w">
          <div className="rv">
            <div className="tag">Vision</div>
            <h2>A vertical AI company, where AI does the work.</h2>
            <p className="lead">
              The vision is AI that does the work instead of only assisting. It grows in three stages, and a broker moves
              to the next only when the one before has earned trust.
            </p>
          </div>
          <div className="stair rv">
            <div className="card">
              <h3>1 · Manual</h3>
              <p>Deals are kept in one organised place and the broker does the work.</p>
            </div>
            <div className="card">
              <h3>2 · Semi-auto</h3>
              <p>AI suggests matches and replies, and the broker approves.</p>
            </div>
            <div className="card">
              <h3>3 · Autonomous</h3>
              <p>AI runs the workflow, speaks to customers and closes the deal itself.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

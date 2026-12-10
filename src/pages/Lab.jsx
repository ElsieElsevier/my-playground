import { lab } from "../content.js"
import { Dots, Footer, Icon } from "../components/ui.jsx"
import { demos, statuses } from "../lab/demos.js"

function StatusPill ({ status }) {
    const s = statuses[status]
    return (
        <span className={`status-pill c-${s.color}`}>

            <span className="status-pill__dot" aria-hidden="true" />
                {s.label}

        </span>
    )
}

function LabBanner() {
    return(
        <section className="lab-banner key-card key-card--fill c-yellow">
            <div className="lab-banner__text">
                <span className="label">{lab.number} Project Lab</span>
                <h1>{lab.title}</h1>
                <p>{lab.text}</p>
            </div>

            <div className="lab-banner__art" aria-hidden="true">
                {Icon.gamepad(56)}
                <Dots />
            </div>

        </section>
    );
}

const canOpen = (d) => d.panel && d.status !== "planned";

function DemoCard ({ demo: d}) {

    const openable = canOpen(d);

    return(
        <article className={`demo-card key-card lift c-${d.color}`}>
            <div className="demo-card__top">
                <span className="demo-icon" aria-hidden="true">{Icon.gamepad(24)}</span>
                <StatusPill status={d.status} />
            </div>

            <div className="demo-card__text">
                <h2>{d.title}</h2>
                <p>{d.summary}</p>
            </div>

            <div className="demo-card__try">
                <span className="eyebrow">Try It</span>
                <p>{d.tryIt}</p>
            </div>

            <div className="demo-card__foot">
                <ul className="chips">
                    {d.runsOn.map((x) =>
                    <li key={x}>{x}</li>
                    )}
                </ul>
                {openable ? (
                    <span className="try-btn">Try Demo</span>
                ) : (
                    <span className="try-btn try-btn--off">
                        {d.status === "building" ? "In development" : "Not started"}
                    </span>
                    )}
            </div>
        </article>
    )
}

function Browse() {
    return(
        <div className="demo-grid">
            {demos.map((d) => <DemoCard key={d.id} demo={d} />)}
        </div>
    )
}

export default function Lab() {
    return(
        <main className="page">
            <LabBanner />
            <Browse />
            <Footer />
        </main>
    )
}
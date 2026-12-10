import { useState } from "react";
import { lab } from "../content.js"
import { Dots, Footer, Icon, TopBar } from "../components/ui.jsx"
import { demos, statuses } from "../lab/demos.js"
import { useParams, Navigate, Link } from "react-router";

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
                    <Link to={`/lab/${d.id}`} className="try-btn">
                        Try demo
                        <span className="visually-hidden">{d.title}</span>
                    </Link>
                ) : (
                    <span className="try-btn try-btn--off">
                        {d.status === "building" ? "In development" : "Not started"}
                    </span>
                    )}
            </div>
        </article>
    )
}


const FILTERS = ["all", "live", "building", "planned"];

function Browse() {
    const [filter, setFilter] = useState("all");
    const shown = demos.filter((d) => filter === "all" || d.status === filter)
    const count = (f) => (f === "all" ? demos.length : demos.filter((d) => d.status === f).length);

    return(
        <div className="lab-browse">
            <div className="lab-toolbar">
                <div className="filters" role="group" aria-label="Filter demos">
                    {FILTERS.map((f) => (
                        <button key={f} 
                        type="button" 
                        className="filter" 
                        aria-pressed={filter === f} 
                        onClick={() => setFilter(f)}>
                            {f === "all" ? "All" : statuses[f].label}
                            <span className="filter__count">{count(f)}</span>
                        </button>
                    )
                )}
                </div>

                <span className="lab-toolbar__note">{lab.wakeNote}</span>
            </div>

            <div className="demo-grid">
                {shown.map((d) => <DemoCard key={d.id} demo={d} />)}
                {shown.length === 0 && <p className="demo-empty">No demos here yet.</p>}
            </div>


        </div>
    )
}

export default function Lab() {

    const { demoId } = useParams();
    const open = demoId ? demos.find((d) => d.id === demoId) : null;

    if (demoId && (!open || !canOpen(open))) return <Navigate to="/lab" replace />;

    return(
        <main className="page">
            <TopBar crumb={open ? `lab / ${open.id}` : "lab"} />
            <LabBanner />
            {open ? <h2>{open.title}</h2> : <Browse />}
            <Footer />
        </main>
    )
}
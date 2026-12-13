import { Btn } from "../ui.jsx";
import { demos, labArchitecture } from "../../lab/demos.js";
import { panels } from "../../lab/panels.js";
import StatusPill from "./StatusPill.jsx";
import RailItem from "./RailItem.jsx";
import "./DemoView.css";
import { Icon } from "../icons.jsx";

export default function DemoView({ demo }) {

    const preview = demo.status !== "live";
    const Panel = panels[demo.id];

    return (
        <div className="lab-play">
            <section className={`stage key-card key-card--lg c-${demo.color}`}>
                <header className="stage__head">
                    <div className="stage__intro">
                        <div className="stage__meta">
                            <StatusPill status={demo.status} />
                            <span className="stage__url">TBD/lab/{demo.id}</span>
                        </div>
                        <h2>{demo.title}</h2>
                        {demo.intro && <p>{demo.intro}</p>}
                        {demo.links && (
                                <div className="btn-row">
                                    {demo.links.map((l) => l.to ? (
                                        <Btn key={l.label} to={l.to}> {l.label}</Btn>
                                    ) : (
                                        <Btn key={l.label} href={l.url} newTab> 
                                        {l.github && Icon.github()}
                                        {l.label}
                                        </Btn>
                                    ))}
                                </div>
                            )}
                    </div>

                    <Btn to="/lab" className="stage__close">{Icon.close()}Close</Btn>

                </header>

                {preview && (
                    <p className="stage__notice">
                        <b>Preview.</b> This demo's live backend hasn't been switched on yet. This is showing sample results
                    </p>
                )}

                <div className="stage__panel">
                    <Panel demo={demo} preview={preview} />
                </div>

                {(demo.steps || demo.specs) && (
                    <div className="stage__info">
                        {demo.steps && (
                            <section className="info-card">
                                <h3 className="eyebrow">How it works</h3>
                                <ol className="steps">
                                    {demo.steps.map((s, i) => (
                                        <li key={s.title}>
                                            <span className="steps__n" aria-hidden="true">
                                                {i + 1}
                                            </span>
                                            <span>
                                                <b>{s.title}</b>
                                                <span>{s.text}</span>
                                            </span>
                                        </li>
                                    ))}
                                </ol>
                            </section>
                        )}

                        {demo.specs && (
                            <section className="info-card">
                                <h3 className="eyebrow">Under the hood</h3>
                                <dl className="specs">
                                    {demo.specs.map((s) => (
                                        <div key={s.label}>
                                            <dt>{s.label}</dt>
                                            <dd>{s.value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </section>
                        )}
                    </div>
                )}
            </section>

            <aside className="rail" aria-label="All demos">
                <div className="rail__list">
                    <span className="eyebrow">Demos</span>
                    <ul>
                        {demos.map((d) => (
                            <RailItem key={d.id} demo={d} current={d.id === demo.id} />
                        ))}
                    </ul>
                </div>

                <div className="rail__how">
                    <span className="eyebrow">How the Lab runs</span>
                    <ol>
                        {labArchitecture.steps.map((s) => (
                            <li key={s.title}>{s.title}</li>
                        ))}
                    </ol>
                    <span className="rail__how-note">$0 while idle · rate-limited · nothing stored</span>
                </div>
            </aside>
        </div>
    );
}
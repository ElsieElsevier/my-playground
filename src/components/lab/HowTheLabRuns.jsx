import { Flow } from "../ui.jsx";
import { labArchitecture } from "../../lab/demos.js";
import "./HowTheLabRuns.css";

export default function HowTheLabRuns() {
    return (
        <section className="lab-how key-card key-card--lg">
            <div className="lab-how__head">
                <h2>How the Lab runs</h2>
                <span>{labArchitecture.note}</span>
            </div>
            <Flow steps={labArchitecture.steps.map((s) => ({ label: s.title, detail: s.text }))} />
            <div className="lab-how__points">
                {labArchitecture.points.map((p) =>
                    <div key={p.title}>
                        <b>{p.title}</b>
                        <span>{p.text}</span>
                    </div>
                )}
            </div>
        </section>
    )
}


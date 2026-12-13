import { useState } from "react";
import { lab } from "../../content.js";
import { demos, statuses } from "../../lab/demos.js";
import DemoCard from "./DemoCard.jsx";
import HowTheLabRuns from "./HowTheLabRuns.jsx";
import "./Browse.css";

const FILTERS = ["all", "live", "building", "planned"];

export default function Browse() {
    const [filter, setFilter] = useState("all");
    const shown = demos.filter((d) => filter === "all" || d.status === filter)
    const count = (f) => (f === "all" ? demos.length : demos.filter((d) => d.status === f).length);

    return (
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
            <HowTheLabRuns />
        </div>
    )
}
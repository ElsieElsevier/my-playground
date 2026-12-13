import { Link } from "react-router";
import { canOpen } from "../../lab/canOpen.js";
import StatusPill from "./StatusPill.jsx";
import "./DemoCard.css";
import { Icon } from "../icons.jsx";

export default function DemoCard({ demo: d }) {
    const openable = canOpen(d);

    return (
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
                        <span className="visually-hidden"> {d.title}</span>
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
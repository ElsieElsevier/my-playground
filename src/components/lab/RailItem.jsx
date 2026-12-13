import { Link } from "react-router";
import { statuses } from "../../lab/demos.js";
import { canOpen } from "../../lab/canOpen.js";
import "./RailItem.css";
import { Icon } from "../icons.jsx";

export default function RailItem({ demo: d, current }) {
    const body = (
        <>
            <span className="rail__icon" aria-hidden="true">{Icon.gamepad(18)}</span>
            <span className="rail__text">
                <b>{d.shortTitle || d.title}</b>
                <span>
                    <span className="rail__dot" aria-hidden="true" />
                    {statuses[d.status].label}
                    {current && " · open"}
                </span>
            </span>
        </>
    );
    const cls = `rail__item c-${d.color}${current ? " is-current" : ""}`;

    return(
        <li>
            {canOpen(d) && !current ? (
                <Link to={`/lab/${d.id}`} className={cls}>{body}</Link>
            ) : (
                <span className={cls} aria-current={current ? "page" : undefined}>{body}</span>
            )}
        </li>
    );
}
import { statuses } from "../../lab/demos.js";
import "./StatusPill.css";

export default function StatusPill({ status }) {
    
    const s = statuses[status] || { label: "Unknown", color: "gray" };
    return (
        <span className={`status-pill c-${s.color}`}>

            <span className="status-pill__dot" aria-hidden="true" />
            {s.label}

        </span>
    )
}

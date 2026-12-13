import { statuses } from "../../lab/demos.js";

export default function StatusPill({ status }) {
    const s = statuses[status]
    return (
        <span className={`status-pill c-${s.color}`}>

            <span className="status-pill__dot" aria-hidden="true" />
            {s.label}

        </span>
    )
}

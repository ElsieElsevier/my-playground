import { useState } from "react";
import "./ArrangelyDemo.css";


const SAMPLE_GUESTS = `Maya: bride's college roommate, loves hiking and photography (with Leo)
Leo: Maya's partner, an outdoorsy software engineer
Grandma Rose: groom's grandmother, prefers a quiet table
Sam: groom's coworker, big board game fan
Priya: groom's coworker, also into board games
Uncle Dave: retired pilot who loves golf (not with Sam)
Aunt June: Uncle Dave's wife, a retired teacher (with Uncle Dave)
Noah: bride's cousin, college student who plays guitar
Ellie: bride's cousin, college student and theater kid
Marcus: groom's best friend from high school, a hiking guide (with Tess)
Tess: Marcus's partner, a wildlife photographer
Mr. Alvarez: groom's old piano teacher`;


const SAMPLE_RESULT = {
    tables: [
        { table: 1, guests: ["Maya", "Leo", "Marcus", "Tess"].map((name) => ({ name })) },
        { table: 2, guests: ["Grandma Rose", "Uncle Dave", "Aunt June", "Mr. Alvarez"].map((name) => ({ name })) },
        { table: 3, guests: ["Sam", "Priya", "Noah", "Ellie"].map((name) => ({ name })) },
    ],
};


function parseGuests(text) {
    const guests = [];
    const problems = [];

    text
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .forEach((line, i) => {
            const colon = line.indexOf(":");
            if (colon < 1) {
                problems.push(`Line ${i + 1} needs a name, a colon, then a description.`);
                return;
            }
            const name = line.slice(0, colon).trim();
            let description = line.slice(colon + 1).trim();
            const guest = { name, description };
            description = description.replace(/\(\s*not with ([^)]+)\)/i, (_, list) => {
                guest.avoid = list.split(/,| and /).map((s) => s.trim()).filter(Boolean);
                return "";
            });
            description = description.replace(/\(\s*with ([^)]+)\)/i, (_, partner) => {
                guest.partner = partner.trim();
                return "";
            });
            guest.description = description.trim();
            if (!guest.description) problems.push(`Add a description for ${name}.`);
            guests.push(guest);
        });
    return { guests, problems };
}

// One card per table
function Result({ result }) {
    return (
        <div className="arr__tables">
            {result.tables.map((t) => (
                <div key={t.table} className="arr__table">
                    <h3>Table {t.table}</h3>
                    <ul>
                        {t.guests.map((g) => (
                            <li key={g.name}>{g.name}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}

export default function ArrangelyDemo() {
    const [text, setText] = useState(SAMPLE_GUESTS);
    const [tables, setTables] = useState(3);
    const [seats, setSeats] = useState(4);
    const [phase, setPhase] = useState("idle");
    const [keepCouples, setKeepCouples] = useState(true);

    const { guests, problems } = parseGuests(text);
    let inputError = null;
    if (!Number.isInteger(tables) || !Number.isInteger(seats) || tables < 1 || seats < 1) {
        inputError = "Tables and seats must be whole numbers, at least 1.";
    } else if (guests.length < 2) {
        inputError = "Add at least two guests, one per line.";
    } else if (problems.length > 0) {
        inputError = problems[0];
    } else if (tables * seats < guests.length) {
        inputError = `Not enough seats: ${tables} tables × ${seats} seats is ${tables * seats}, but you have ${guests.length} guests.`;
    }

    function run(e) {
        e.preventDefault();
        if (inputError) return;
        setPhase("loading");
        setTimeout(() => setPhase("done"), 900);
    }

    return (
        <form className="arr" onSubmit={run}>
            <div className="field">
                <label htmlFor="arr-guests">Guest list</label>
                <textarea id="arr-guests" rows={10} value={text} onChange={(e) => setText(e.target.value)} />
            </div>

            <div className="arr__controls">
                <div className="field">
                    <label htmlFor="arr-tables">Tables</label>
                    <input
                        id="arr-tables"
                        type="number"
                        min={1}
                        max={10}
                        value={tables}
                        onChange={(e) => setTables(Number(e.target.value))}
                    />
                </div>
                <div className="field">
                    <label htmlFor="arr-seats">Seats</label>
                    <input
                        id="arr-seats"
                        type="number"
                        min={2}
                        max={12}
                        value={seats}
                        onChange={(e) => setSeats(Number(e.target.value))}
                    />
                </div>
                <label className="arr__check">
                    <input type="checkbox" checked={keepCouples} onChange={(e) => setKeepCouples(e.target.checked)} />
                    Keep couples together
                </label>
                <button type="submit" className="try-btn" disabled={!!inputError || phase === "loading"}>
                    {phase === "loading" ? "Seating…" : "Seat my guests"}
                </button>
            </div>

            {inputError && <p className="arr__error">{inputError}</p>}

            {phase === "done" && (
                <>
                    <p className="arr__note">
                        Sample result{keepCouples ? ", with couples kept together" : ""}: the live seating service isn't switched on yet.
                    </p>                    
                    <Result result={SAMPLE_RESULT} />
                </>
            )}
        </form>
    );
}
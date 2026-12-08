import { lab } from "../content.js"
import { Dots, Footer, Icon } from "../components/ui.jsx"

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

export default function Lab() {
    return(
        <main className="page">
            <LabBanner />
            <Footer />
        </main>
    )
}
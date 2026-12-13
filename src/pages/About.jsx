import { about } from "../content.js";
import { Footer, TopBar } from "../components/ui.jsx";

export default function About() {
    return (
        <main className="page">
            <TopBar crumb="about" />
            <section className="intro key-card key-card--lg">
                <h1>{about.title}</h1>
                {about.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                ))}
            </section>
            <Footer />
        </main>
    );
}
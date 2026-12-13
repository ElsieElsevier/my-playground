import { home } from "../content.js";
import { Btn, Footer, TopBar } from "../components/ui.jsx";

export default function Hub() {
    return (
        <main className="page">
            <TopBar crumb="home" />
            <section className="intro key-card key-card--lg">
                <h1>{home.title}</h1>
                <p>{home.text}</p>
                <div className="btn-row">
                    <Btn to="/lab">Explore the Lab</Btn>
                    <Btn to="/about">About me</Btn>
                </div>
            </section>
            <Footer />
        </main>
    );
}
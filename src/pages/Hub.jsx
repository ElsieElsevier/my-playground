import { Btn, Icon, Footer } from "../components/ui.jsx";

export default function Hub() {
    return(
        <main className="page">
            <h1>Portfolio Coming Soon!</h1>
            <Btn to="/lab">{Icon.back()} Back to the Lab</Btn>
            <Footer />
        </main>
    )
}
import { Navigate, useParams } from "react-router";
import { demos } from "../lab/demos.js";
import { Btn, Footer, TopBar } from "../components/ui.jsx";
import { Icon } from "../components/icons.jsx";


export default function Writeup() {

    const { demoId } = useParams();
    const demo = demos.find((d) => d.id === demoId);

    if (!demo || !demo.writeup) return <Navigate to="/lab" replace />;

    return (
        <main className="page">
        <TopBar crumb={`projects / ${demo.id}`} />
        <h1>{demo.title}</h1>
        <p>{demo.writeup}</p>
        <Btn to={`/lab/${demo.id}`}>{Icon.back()} Back to the demo</Btn>
        <Footer />
        </main>
  );
}
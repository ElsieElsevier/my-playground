import { Navigate, useParams } from "react-router";
import { demos } from "../lab/demos.js";
import { canOpen } from "../lab/canOpen.js";
import { Footer, TopBar } from "../components/ui.jsx";
import LabBanner from "../components/lab/LabBanner.jsx";
import Browse from "../components/lab/Browse.jsx";
import DemoView from "../components/lab/DemoView.jsx";

export default function Lab() {
  const { demoId } = useParams();
  const open = demoId ? demos.find((d) => d.id === demoId) : null;

  if (demoId && (!open || !canOpen(open))) return <Navigate to="/lab" replace />;

  return (
    <main className="page">
      <TopBar crumb={open ? `lab / ${open.id}` : "lab"} />
      <LabBanner />
      {open ? <DemoView demo={open} /> : <Browse />}
      <Footer />
    </main>
  );
}
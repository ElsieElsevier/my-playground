import { panels } from "./panels.js";

export const canOpen = (d) => Boolean(d.panel && d.status !== "planned" && panels[d.id]);
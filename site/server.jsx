import { renderToString } from "react-dom/server";
import { App } from "./app.jsx";
export { DESCRIPTION, FAQ, TITLE } from "./content.js";
export const html = () => renderToString(<App />);
export { guides } from "./guides.jsx";

import { createElement } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

/** The whole page as HTML. vite.config.ts puts it in index.html. */
export const render = () => renderToString(createElement(App));

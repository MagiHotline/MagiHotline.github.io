import { now } from "./index.astro.0.mts";

if (document.getElementById("time") != null) {
  document.getElementById("time")?.innerHTML = now;
}

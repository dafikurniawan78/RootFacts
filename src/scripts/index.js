import "../styles/styles.css";
import App from "./pages/app.js";

document.addEventListener("DOMContentLoaded", async () => {
  const app = new App({
    container: document.querySelector("#app-root"),
  });

  await app.renderPage();

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
   navigator.serviceWorker
      .register("/sw.js")
      .then((reg) => console.log("Service Worker registered with scope:", reg.scope))
      .catch((error) => console.error("Service Worker registration failed:", error));
  });
}

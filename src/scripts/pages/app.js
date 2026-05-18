import LandingPage from "./landing/landing-page.js";
import HomePage from "./home/home-page.js";
import AlbumPage from "./album/album-page.js";

class App {
  #container = null;
  #currentPage = null;

  constructor({ container }) {
    this.#container = container;
  }

  async renderPage() {
    await this.navigateTo("landing");
  }

  async navigateTo(pageId, referrer = "landing") {
    if (this.#currentPage && typeof this.#currentPage.destroy === "function") {
      this.#currentPage.destroy();
    }

    if (pageId === "landing") {
      this.#currentPage = new LandingPage({
        onStartScan: () => this.navigateTo("scanner"),
        onOpenAlbum: () => this.navigateTo("album", "landing"),
      });
    } else if (pageId === "scanner") {
      this.#currentPage = new HomePage({
        onBack: () => this.navigateTo("landing"),
        onOpenAlbum: () => this.navigateTo("album", "scanner"),
      });
    } else if (pageId === "album") {
      this.#currentPage = new AlbumPage({
        onBack: () => this.navigateTo(referrer),
      });
    }

    this.#container.innerHTML = await this.#currentPage.render();
    await this.#currentPage.afterRender();
  }
}

export default App;

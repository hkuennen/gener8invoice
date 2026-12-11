import Logo from "./Logo";
import { GITHUB_URL } from "../utils/constants";

const SiteNav = () => (
  <nav className="site-nav" aria-label="Main">
    <div className="container site-nav__inner">
      <Logo />
      <div className="site-nav__links">
        <a className="site-nav__link" href="#how-it-works">
          How it works
        </a>
        <a className="site-nav__link" href="#editor">
          Editor
        </a>
        <a className="site-nav__link" href={GITHUB_URL} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a className="btn btn--primary btn--sm" href="#editor">
          Create invoice
        </a>
      </div>
    </div>
  </nav>
);

export default SiteNav;

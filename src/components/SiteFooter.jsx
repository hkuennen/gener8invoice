import { GITHUB_URL } from "../utils/constants";

const SiteFooter = () => (
  <footer className="site-footer">
    <div className="container site-footer__inner">
      <span>gener8invoice · free and open source</span>
      <span className="site-footer__links">
        <a href={GITHUB_URL} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </span>
    </div>
  </footer>
);

export default SiteFooter;

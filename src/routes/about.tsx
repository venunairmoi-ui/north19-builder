import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

const title = "About — North19";
const description =
  "Custom applications, technology consulting and advisory, and on-premise business software. Based in Mumbai, India.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://north19tech.com/about" },
      { property: "og:image", content: "https://north19tech.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://north19tech.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://north19tech.com/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="placeholder-page page-container">
      <div className="eyebrow">
        <span className="eyebrow-rule" />
        North19
      </div>
      <h1>About North19</h1>
      <p className="placeholder-message">
        North19 helps organisations put technology to work, through consulting and advisory services
        and our own on-premise business applications.
      </p>
      <div className="legal-content">
        <section>
          <h2>What we can do for you</h2>
          <p>
            Backed by 30+ years of enterprise IT leadership, we take on work from diagnosis to
            delivered result.
          </p>
          <ul>
            <li>
              <strong>Custom applications:</strong> building applications customised to your
              business.
            </li>
            <li>
              <strong>Digital transformation:</strong> redesigning business processes and the
              technology behind them.
            </li>
            <li>
              <strong>AI strategy and technology advisory:</strong> independent counsel on AI,
              technology due diligence and governance, including second opinions on large technology
              investments.
            </li>
            <li>
              <strong>IT strategy and cost:</strong> technology roadmaps, enterprise architecture,
              vendor and infrastructure management, and IT cost optimisation.
            </li>
          </ul>
        </section>
        <section>
          <h2>What we've already built</h2>
          <ul>
            <li>
              <Link to="/m3" className="contact-mail">
                M³
              </Link>
              : match every invoice to its PO and goods receipt automatically, on your own server.
            </li>
            <li>
              <Link to="/recruitlite" className="contact-mail">
                RecruitLite AI
              </Link>
              : run your full hire pipeline without putting candidate data in someone else's cloud.
            </li>
          </ul>
        </section>
        <section>
          <h2>Software that runs where you decide</h2>
          <p>
            Our products are installed on your own server or machine, not rented as a cloud service.
            Nothing leaves your network by default, and nothing has to.
          </p>
        </section>
        <section>
          <h2>Try it before you talk to us</h2>
          <p>
            You can download a free trial of either product yourself, with no sales call required.
            Pricing is a conversation that follows, based on how you'll use the software.
          </p>
        </section>
        <section>
          <h2>Founder</h2>
          <p>
            Venugopal Nair founded North19 after 30+ years in enterprise IT leadership across
            logistics, facility management, manufacturing and financial services, to build the kind
            of software he spent three decades buying and integrating.
          </p>
          <p>
            Before North19, he was Chief Technology Officer at Unify Facility Management and 23North
            Logistics, Director of IS&amp;S for the Indian Sub-Continent at CEVA Logistics, and
            Assistant Vice President of IT &amp; ITES at Agility Logistics. He started as a
            programmer at the Reserve Bank of India.
          </p>
          <p>
            He completed the Executive Programme in Business Management at IIM Calcutta, and is a
            Prince2 Practitioner and Six Sigma Green Belt.
          </p>
          <p>
            <a className="contact-mail" href="https://venugopal.north19tech.com">
              Read Venugopal's full profile
            </a>
          </p>
        </section>
        <section>
          <h2>Where to find us</h2>
          <p>
            North19 Technologies is based in Mumbai, India.{" "}
            <Link to="/contact" className="contact-mail">
              Send us a message
            </Link>{" "}
            or email{" "}
            <a className="contact-mail" href="mailto:info@north19tech.com">
              info@north19tech.com
            </a>
            . We reply within one business day.
          </p>
        </section>
      </div>
      <div className="placeholder-bottom">
        <Link to="/">
          <ArrowLeft size={17} /> Back to North19
        </Link>
      </div>
    </div>
  );
}

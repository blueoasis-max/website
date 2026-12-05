import Link from "next/link";

/** Published 5 December 2026; approved for publication by the Blue Oasis team. Statistics come only from src/content/stats.ts. */
export function WebsiteCostBody() {
  return (
    <>
      <p>&quot;How much is a website?&quot; is like asking &quot;how much is a car?&quot; The honest answer is: it depends on what you need it to do. But the factors that drive the price are predictable, and once you know them, you can budget with confidence and compare quotes fairly.</p>
      <h2>The three ways to get a website built</h2>
      <div className="overflow-x-auto"><table><thead><tr><th scope="col">Option</th><th scope="col">Best for</th><th scope="col">The trade-off</th></tr></thead><tbody><tr><td>Do it yourself with a website builder</td><td>Very early businesses testing an idea</td><td>Lowest cash cost, highest time cost; design, copy and setup are all on you</td></tr><tr><td>Hire a freelancer</td><td>A clearly defined, smaller project</td><td>Quality and reliability vary widely; check past work and who handles changes later</td></tr><tr><td>Hire an agency</td><td>A business that needs strategy, copy, design and build in one place</td><td>Higher fee, but one team owns the result and the process is usually more structured</td></tr></tbody></table></div>
      <h2>What drives the price</h2>
      <ol><li><strong>Number of pages.</strong> A single page costs far less than a site with separate pages for each service.</li><li><strong>Copywriting.</strong> Writing clear, persuasive copy takes as long as the design. Check whether a quote includes it.</li><li><strong>Custom design vs template.</strong> A custom design fits your brand; a template is quicker and cheaper.</li><li><strong>Features and integrations.</strong> Booking systems, CRMs, payment, chat and analytics all add setup work.</li><li><strong>Responsive build and testing.</strong> Most visitors arrive on a phone, so a site that isn&apos;t built and tested for mobile is not finished.</li><li><strong>Revisions.</strong> Know how many rounds of changes are included.</li></ol>
      <h2>What&apos;s usually extra</h2>
      <p>Whatever you pay for the build, budget separately for:</p>
      <ul><li><strong>Domain name</strong>, renewed every year.</li><li><strong>Hosting</strong>, usually monthly or yearly.</li><li><strong>Premium software or licences</strong>, such as paid plugins, fonts or themes.</li><li><strong>Third-party subscriptions</strong>, such as booking tools, email marketing or a CRM.</li><li><strong>Ongoing updates</strong>, unless a maintenance plan is included.</li></ul>
      <p>Keeping the domain and hosting in your own name is good practice: if you ever change who looks after the site, you keep control.</p>
      <h2>Example: Blue Oasis web design pricing</h2>
      <p>To make this concrete, here is what Blue Oasis charges, as one-time project fees in US dollars:</p>
      <div className="overflow-x-auto"><table><thead><tr><th scope="col">Package</th><th scope="col">Price</th><th scope="col">What you get</th></tr></thead><tbody><tr><td>Starter</td><td>$997</td><td>A clean, credible single-page website with an enquiry form and copywriting for the page</td></tr><tr><td>Growth</td><td>$2,500</td><td>A multi-page website with copywriting for up to 5 pages and structured enquiry paths</td></tr><tr><td>Premium</td><td>$5,000</td><td>A fuller site with copywriting for up to 10 pages, stronger brand integration, multiple conversion paths and selected integrations</td></tr></tbody></table></div>
      <p>Domain, hosting, premium licences and third-party subscriptions are separate unless a written proposal includes them.</p>
      <h2>Questions to ask before you sign</h2>
      <ul><li>Is copywriting included, and for how many pages?</li><li>How many revision rounds are included?</li><li>Who owns the domain, hosting account and website files?</li><li>What happens if I need changes after launch?</li><li>Will it be built and tested for mobile?</li></ul>
      <p>If you&apos;d like a recommendation for your business, see <Link href="/services/web-design">Blue Oasis&apos;s small business web design service</Link> or <Link href="/contact">book a free strategy call</Link>.</p>
    </>
  );
}

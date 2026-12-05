import { formatPackagePrice, SERVICES, type Service } from "./pricing";

/**
 * One search-focused page per packaged service (/services/<slug>), added 5 December 2026 for US search
 * visibility. Every fact here comes from services.json (prices, inclusions, exclusions, notes); the page
 * copy only frames those facts around what buyers search for. No results, clients or guarantees are claimed.
 */
export type ServicePageFaq = { question: string; answer: string };

export type ServicePage = {
  slug: string;
  serviceId: string;
  /** <title> (the layout adds " · Blue Oasis"). Holds the main search phrase. */
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  whoHeading: string;
  faqs: (s: Service) => ServicePageFaq[];
};

const tier = (s: Service, t: string) => s.packages.find((p) => p.tier === t)!;
const priceOf = (s: Service, t: string) => {
  const p = tier(s, t);
  return `${formatPackagePrice(p)}${p.setupFee ? " plus a one-time setup fee" : ""}`;
};
const pricesLine = (s: Service) =>
  `Starter is ${priceOf(s, "Starter")}, Growth is ${priceOf(s, "Growth")} and Premium is ${priceOf(s, "Premium")}. All prices are in US dollars, and every project starts with a free strategy call.`;

const WHERE =
  "Yes. Blue Oasis works remotely with small businesses in the United States, the United Kingdom, Canada, Australia and Nigeria. Prices are in US dollars, and every project starts with a free strategy call.";

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "ai-automation",
    serviceId: "automation",
    title: "AI automation agency for small businesses",
    description:
      "Blue Oasis is an AI automation agency for small businesses: automated lead follow-up, booking enquiries and customer FAQs, built around your process. Packages from $997.",
    eyebrow: "AI automation agency",
    h1: "AI automation for small businesses that can't afford to miss a lead",
    intro: [
      "Most small businesses don't lose customers because of a bad offer. They lose them in the gaps: an enquiry answered the next morning, a quote nobody followed up, a question that went unanswered on a weekend.",
      "Blue Oasis builds AI automation around the way your business already works. We map one process from start to finish, connect it to the channels your customers use, and set up follow-up that sends the right message at the right time, with a person stepping in whenever a conversation needs one.",
    ],
    whoHeading: "Which package fits your business",
    faqs: (s) => [
      {
        question: "What can an AI automation agency automate for a small business?",
        answer:
          "The most common starting points are lead follow-up, booking enquiries and answers to frequently asked customer questions. The Growth package runs up to three connected workflows, such as lead capture and follow-up, customer service or FAQ responses, and one more agreed process, with ongoing monitoring and optimisation.",
      },
      { question: "How much does AI automation cost?", answer: pricesLine(s) },
      {
        question: "Are software and messaging fees included?",
        answer:
          "No. Third-party software, API, messaging and subscription fees are paid separately, so the tools and accounts stay yours.",
      },
      {
        question: "Will customers be talking to a robot?",
        answer:
          "Only where you want them to. Every workflow includes a human handoff or escalation step, and the AI answers only from information you supply or approve.",
      },
      { question: "Do you work with businesses in the US?", answer: WHERE },
    ],
  },
  {
    slug: "social-media-marketing",
    serviceId: "content",
    title: "Social media marketing for small businesses",
    description:
      "Social media marketing and content creation for small businesses: planned content, platform-ready graphics, carousels and short videos, and ongoing social media management. From $350.",
    eyebrow: "Social media marketing",
    h1: "Social media marketing for small businesses, planned and posted for you",
    intro: [
      "Posting when you remember to is not a strategy. Customers check your social pages before they call, and an account that went quiet three months ago tells them more than you'd like.",
      "Blue Oasis plans your content around a clear theme, designs platform-ready graphics, carousels and short videos in your brand's colours and fonts, and, on the monthly packages, manages publishing on the platforms that matter to your customers.",
    ],
    whoHeading: "Which package fits your business",
    faqs: (s) => [
      {
        question: "What does social media marketing for a small business include?",
        answer:
          "The Starter package is a one-off batch of content: static graphics, carousels and short videos with matching captions and a basic content plan. The Growth and Premium packages add a monthly content flow and social media management on a set number of platforms.",
      },
      { question: "How much does social media management cost?", answer: pricesLine(s) },
      {
        question: "Is paid advertising included?",
        answer:
          "No. Paid advertising management and ad spend are not part of these packages, and neither is on-site photography or filming. We can scope advertising separately on your strategy call.",
      },
      {
        question: "Do you reply to comments and messages?",
        answer:
          "Community management is limited to the time allowance stated in each package. Customer service, sales conversations and handling bookings stay with your team.",
      },
      { question: "Do you work with businesses in the US?", answer: WHERE },
    ],
  },
  {
    slug: "video-editing",
    serviceId: "video",
    title: "Video editing services for small businesses",
    description:
      "Short-form video editing for small businesses and creators: your footage turned into polished, captioned videos ready to publish, as a one-off batch or every month. From $250.",
    eyebrow: "Video editing services",
    h1: "Video editing that turns the footage you already have into videos people watch",
    intro: [
      "Most businesses already have the footage: phone clips from the shop floor, a product demo, a talk from last month's event. What they don't have is the time to cut it into something people will watch to the end.",
      "Blue Oasis edits the footage you supply into short-form videos with captions, music, clean pacing, colour correction and balanced audio, exported in the formats and aspect ratios you agree.",
    ],
    whoHeading: "Which package fits your business",
    faqs: (s) => [
      {
        question: "Do you film the videos?",
        answer:
          "No. This service edits footage you supply. Filming, raw footage capture and reshoots are not included, which keeps the cost down and lets you film on your own schedule.",
      },
      { question: "How much does video editing cost?", answer: pricesLine(s) },
      {
        question: "Does video editing include posting to social media?",
        answer:
          "No. This service is focused on editing and production; it does not include full social media management. If you also want posting and planning, see our social media marketing service.",
      },
      {
        question: "What kind of videos do you edit?",
        answer:
          "Short-form videos of up to about a minute: the format used on Instagram Reels, TikTok and YouTube Shorts. Long-form YouTube production is a separate service.",
      },
      { question: "Do you work with businesses in the US?", answer: WHERE },
    ],
  },
  {
    slug: "youtube-channel-management",
    serviceId: "youtube",
    title: "YouTube channel management and AI YouTube channel creation",
    description:
      "Managed YouTube channel creation for businesses and creators: topic research, scripts, AI voiceovers, video production, thumbnails, search optimisation and publishing. From $750 a month.",
    eyebrow: "YouTube channel management",
    h1: "A managed YouTube channel, from topic research to published video",
    intro: [
      "A YouTube channel compounds: every useful video keeps finding viewers long after it's published. The hard part is keeping a schedule while also running a business.",
      "Blue Oasis runs the channel for you. We research topics, write scripts, produce each video with AI-generated voiceovers, design thumbnails, optimise titles and descriptions for search, and publish on a steady schedule. Every video is original, reviewed for quality and made to follow YouTube's policies.",
    ],
    whoHeading: "Which package fits your channel",
    faqs: (s) => [
      {
        question: "What is an AI or faceless YouTube channel?",
        answer:
          "A channel where videos are built from research, scripts, AI-generated voiceovers and visuals rather than someone on camera. It suits businesses and creators who want a consistent channel without filming themselves.",
      },
      { question: "How much does YouTube channel management cost?", answer: pricesLine(s) },
      {
        question: "Do you guarantee views, subscribers or monetisation?",
        answer:
          "No. Blue Oasis does not guarantee views, subscribers, revenue or monetisation. What each package sets out is the work: a stated number of original videos each month, uploaded and scheduled for you.",
      },
      {
        question: "Is this the same as video editing?",
        answer:
          "No. This is a managed channel-production service covering research, scripting, voiceover, production, thumbnails, search optimisation and publishing. Editing footage you supply is our separate video editing service.",
      },
      { question: "Do you work with businesses in the US?", answer: WHERE },
    ],
  },
  {
    slug: "web-design",
    serviceId: "web",
    title: "Web design for small businesses",
    description:
      "Small business web design: responsive, custom-designed websites with clear service pages and enquiry paths, from a one-page site to a full multi-page build. One-time fees from $997.",
    eyebrow: "Small business web design",
    h1: "Web design for small businesses that need their website to bring in enquiries",
    intro: [
      "Your website is often the first conversation a customer has with your business, and many small business sites end that conversation early: slow pages, unclear services and no obvious next step.",
      "Blue Oasis designs responsive websites that explain what you do, build credibility and make it easy to get in touch, from a single page for a new business to a multi-page site with structured enquiry paths and selected integrations.",
    ],
    whoHeading: "Which package fits your business",
    faqs: (s) => [
      {
        question: "How much does a small business website cost?",
        answer: `${pricesLine(s)} Web design packages are one-time project fees, not monthly subscriptions.`,
      },
      {
        question: "Are hosting and the domain included?",
        answer:
          "No. Domain registration, hosting, premium software licences and third-party subscriptions are separate unless a written proposal includes them, so the accounts stay in your name.",
      },
      {
        question: "Can you build an online store?",
        answer:
          "Advanced e-commerce, extensive product catalogues and custom web applications are not part of the standard packages. Tell us what you need on your strategy call and we will scope it separately.",
      },
      {
        question: "Do you write the website copy?",
        answer:
          "Yes. Copywriting is included, based on the business information you provide, so your site explains what you do in words your customers use.",
      },
      { question: "Do you work with businesses in the US?", answer: WHERE },
    ],
  },
];

export const servicePageFor = (slug: string) => SERVICE_PAGES.find((p) => p.slug === slug);
export const servicePageForId = (serviceId: string) => SERVICE_PAGES.find((p) => p.serviceId === serviceId);
export const serviceFor = (page: ServicePage) => SERVICES.find((s) => s.id === page.serviceId)!;

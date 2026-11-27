// Approved statistics (Blue_Oasis_Website_Build.md, section 11). Use only these,
// and always show the source link next to the number. `claim` reads on from
// `figure` ("37.8%" + "of calls to small businesses reach a live person").

export type Stat = { id: string; figure: string; claim: string; source: string; url: string };

export const STATS: Stat[] = [
  {
    id: "us-genai",
    figure: "58%",
    claim: "of US small businesses use generative AI (up from 40% in 2024)",
    source: "US Chamber of Commerce, 2025",
    url: "https://www.uschamber.com/technology/artificial-intelligence/u-s-chambers-latest-empowering-small-business-report-shows-majority-of-businesses-in-all-50-states-are-embracing-ai",
  },
  {
    id: "live-person",
    figure: "37.8%",
    claim: "of calls to small businesses reach a live person",
    source: "411 Locals, via dev.to",
    url: "https://dev.to/connor_gallic/how-to-stop-missing-business-calls-7-fixes-that-actually-work-38k1",
  },
  {
    id: "salon-unanswered",
    figure: "37%",
    claim: "of calls to salons and spas go unanswered",
    source: "Zenoti",
    url: "https://www.zenoti.com/en-uk/thecheckin/how-track-salon-call-conversion-rate",
  },
  {
    id: "five-minutes",
    figure: "~21×",
    claim: "more likely to qualify a lead when a business responds within 5 minutes rather than waiting 30",
    source: "Callingly (Lead Response Management study)",
    url: "https://callingly.com/blog/state-of-speed-to-lead",
  },
  {
    id: "three-percent",
    figure: "3%",
    claim: "of teams respond to new leads within 5 minutes",
    source: "Neil Patel",
    url: "https://neilpatel.com/marketing-stats/response-time-new-leads/",
  },
  {
    id: "diy-marketing",
    figure: "54%",
    claim: "of small business owners manage marketing on their own",
    source: "BrightLocal",
    url: "https://www.brightlocal.com/research/smb-m",
  },
  {
    id: "not-knowing",
    figure: "23%",
    claim: "of SMB decision-makers say not knowing what's working is their top marketing frustration",
    source: "Constant Contact via MarketingProfs",
    url: "https://www.marketingprofs.com/chirp/2024/53746/leveraging-ai-for-viral-content-is-it-possible",
  },
];

export function stat(id: string): Stat {
  const s = STATS.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown stat: ${id}`);
  return s;
}

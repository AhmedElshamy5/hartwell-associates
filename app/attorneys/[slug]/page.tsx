import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ChatbotWidget from "@/components/ChatbotWidget";
import AttorneyProfile from "./AttorneyProfile";
import { notFound } from "next/navigation";

const attorneys: Record<string, {
  name: string;
  title: string;
  jd: string;
  focus: string;
  bar: string;
  bio: string[];
  notable: string[];
  initials: string;
  publications?: string[];
}> = {
  "jonathan-hartwell": {
    name: "Jonathan R. Hartwell",
    title: "Founding Partner",
    jd: "Northwestern Pritzker School of Law, JD 1994",
    focus: "Criminal Defense · Real Estate Law",
    bar: "Illinois State Bar (1994) · U.S. District Court, N.D. Illinois · 7th Circuit Court of Appeals",
    bio: [
      "After graduating from Northwestern Pritzker in 1994, Hartwell joined the Cook County State's Attorney's Office, where he spent eight years prosecuting felony cases across Cook County's criminal courts. During those eight years, he tried over 80 jury trials — including 14 murder cases.",
      "In 1998, he left the prosecution side and opened a solo practice on W. Randolph Street. The decision wasn't complicated: he wanted to build something rather than staff a position, and he believed the skills he'd spent eight years developing had more value on the defense side.",
      "Since founding the firm, he has tried over 150 cases in Illinois courts. The practice covers criminal defense at all levels — from DUI and misdemeanor charges to complex federal white-collar matters — and complex real estate transactions.",
      "He has never advertised. Every client over 26 years has come through referral.",
    ],
    notable: [
      "State v. Martinez — first-degree murder acquittal, Cook County 2019",
      "U.S. v. Reynolds — federal wire fraud acquittal, N.D. Illinois 2021",
      "State v. Abubakar — aggravated assault dismissal on suppression motion, 2022",
      "$47M commercial real estate transaction — Chicago CBD, 2022",
      "Multi-party partnership dissolution — $18M in assets, 2020",
    ],
    initials: "JH",
    publications: [
      "\"Prosecutorial Perspective in Criminal Defense,\" Illinois Bar Journal, 2006",
      "\"Real Estate Due Diligence in a Volatile Market,\" Chicago Lawyer, 2019",
    ],
  },
  "sarah-chen": {
    name: "Sarah Chen",
    title: "Partner, Family Law",
    jd: "University of Chicago Law School, JD 2002",
    focus: "Family Law · Domestic Relations",
    bar: "Illinois State Bar (2002) · Certified Family Mediator (AMFM) · Collaborative Law Practitioner",
    bio: [
      "Chen graduated from the University of Chicago Law School in 2002 and spent six years at a large Chicago firm before joining Hartwell & Associates in 2008. During those six years, she handled over 100 family law matters ranging from uncontested divorces to complex contested custody cases involving child psychologists, forensic accountants, and guardians ad litem.",
      "At Hartwell, she built the family law practice from scratch. It now handles over 60 matters per year, with a strong emphasis on mediated and collaborative resolutions when possible. Her view: litigation is a tool, not a default, and the cases that settle well tend to produce more stable outcomes for children and families than ones that go to trial.",
      "She holds active certification as a family mediator through the Academy of Professional Family Mediators and has completed collaborative law training through the International Academy of Collaborative Professionals.",
    ],
    notable: [
      "High-net-worth divorce — $8M estate, three properties, business interests, 2020",
      "Multi-state custody arrangement — Illinois and Wisconsin courts, 2022",
      "Contested adoption of three siblings — 18-month proceedings, 2021",
      "International relocation custody dispute — successfully mediated, 2023",
    ],
    initials: "SC",
    publications: [
      "\"Collaborative Law in Illinois: An Update,\" Chicago Bar Association, 2018",
    ],
  },
  "marcus-williams": {
    name: "Marcus Williams",
    title: "Associate, Corporate Law",
    jd: "DePaul University College of Law, JD 2010 · LLM Business Law 2011",
    focus: "Corporate Law · Business Transactions",
    bar: "Illinois State Bar (2010) · U.S. District Court, N.D. Illinois",
    bio: [
      "Williams graduated from DePaul University College of Law in 2010 and completed an LLM in business law the following year. He then spent six years at a boutique transactional firm in Chicago's Fulton Market district, where he worked primarily on M&A transactions and commercial contracts for technology and manufacturing companies.",
      "He joined Hartwell & Associates in 2017 to build a dedicated corporate practice. In the seven years since, he has established ongoing counsel relationships with over 40 Chicago-area businesses and completed transactions ranging from startup formation documents to a $23M technology company acquisition.",
      "His practice covers the full lifecycle of business legal needs: formation and governance, employment agreements, commercial contracts, shareholder disputes, and M&A. He is particularly experienced with technology company transactions and healthcare sector contracts.",
    ],
    notable: [
      "$23M technology company acquisition — buyer representation, 2023",
      "Series A documentation — Chicago fintech startup, $6M round, 2022",
      "Multi-party shareholder dispute resolution — four parties, eight-month process, 2021",
      "National franchise agreement drafting and registration — 12-state rollout, 2020",
    ],
    initials: "MW",
  },
  "elena-vasquez": {
    name: "Elena Vasquez",
    title: "Associate, Personal Injury",
    jd: "Loyola University Chicago School of Law, JD 2009",
    focus: "Personal Injury · Wrongful Death",
    bar: "Illinois State Bar (2009) · Board Certified, Civil Trial Advocacy (NBTA) · American Board of Trial Advocates",
    bio: [
      "Vasquez graduated from Loyola University Chicago School of Law in 2009 and spent five years at a national personal injury firm before joining Hartwell & Associates in 2013. At the national firm, she worked on construction accident and medical malpractice cases, developing trial skills on large, well-funded cases that many plaintiff attorneys don't encounter until late career.",
      "At Hartwell, she has recovered over $85 million in settlements and verdicts across auto accidents, construction injuries, medical malpractice, and wrongful death cases. She is board certified in civil trial advocacy by the National Board of Trial Advocacy — a credential held by fewer than 2% of Illinois attorneys.",
      "Her approach to cases is straightforward: evaluate honestly, prepare thoroughly, and don't settle for less than the case is worth. She declines cases she doesn't believe in, which means the cases she takes, she takes seriously.",
    ],
    notable: [
      "$12M verdict — construction site fall injury, Cook County 2014",
      "$8.5M settlement — commercial truck accident, multiple injuries, 2019",
      "$6.2M verdict — surgical malpractice, wrongful death, 2022",
      "$4.8M settlement — nursing home negligence, 2023",
    ],
    initials: "EV",
    publications: [
      "\"Proving Damages in Construction Injury Cases,\" Illinois Trial Lawyer, 2016",
      "\"Medical Expert Witness Strategy,\" ITLA Annual Conference, 2020",
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(attorneys).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const attorney = attorneys[slug];
  if (!attorney) return { title: "Attorney Not Found" };
  return {
    title: `${attorney.name} | Hartwell & Associates`,
    description: `${attorney.title} — ${attorney.focus}. Hartwell & Associates, Chicago.`,
  };
}

export default async function AttorneyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const attorney = attorneys[slug];
  if (!attorney) notFound();

  return (
    <>
      <Navigation />
      <main>
        <AttorneyProfile attorney={attorney} slug={slug} />
      </main>
      <Footer />
      <ChatbotWidget />
    </>
  );
}

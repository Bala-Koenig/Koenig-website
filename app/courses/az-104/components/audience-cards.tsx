import { User, Users, Layers, SlidersHorizontal, FlaskConical, Award, Video, HelpCircle, BarChart3, MapPin, MessageSquare, Circle } from "lucide-react";
import { CorporateQuoteModal } from "./corporate-quote-modal";
import { RequestInfoModal } from "./request-info-modal";

const FORMAT_PILLS = [
  { icon: MessageSquare, label: "Live online" },
  { icon: MessageSquare, label: "Classroom" },
  { icon: Circle, label: "Self-paced" },
  { icon: Users, label: "1-on-1" },
];

const INDIVIDUAL_BENEFITS = [
  { icon: SlidersHorizontal, text: "Customised programme built around your goals" },
  { icon: User, text: "Role-mapped training for your job role" },
  { icon: FlaskConical, text: "Hands-on labs and guided practice" },
  { icon: Award, text: "Certification pathways, with optional exam vouchers" },
  { icon: Video, text: "Class recordings" },
  { icon: HelpCircle, text: "Free online doubt-clearing session with self-paced courses" },
  { icon: BarChart3, text: "Skill benchmarking and self-assessment" },
];

const ENTERPRISE_BENEFITS = [
  { icon: SlidersHorizontal, text: "Customised programmes built around your team's needs" },
  { icon: User, text: "Role-mapped training for different team roles" },
  { icon: FlaskConical, text: "Hands-on labs and guided practice" },
  { icon: Award, text: "Certification pathways, with optional exam vouchers" },
  { icon: Video, text: "Class recordings" },
  { icon: HelpCircle, text: "Free online doubt-clearing session with self-paced courses" },
  { icon: BarChart3, text: "Skill benchmarking and training ROI measurement" },
  { icon: MapPin, text: "Fly-Me-a-Trainer: a certified trainer comes to your location, with travel and accommodation included" },
];

function AudienceCard({
  dark,
  icon,
  title,
  subheading,
  formatLabel,
  benefits,
  cta,
}: {
  dark?: boolean;
  icon: React.ReactNode;
  title: string;
  subheading: string;
  formatLabel: string;
  benefits: { icon: React.ElementType; text: string }[];
  cta: React.ReactNode;
}) {
  const iconCircleCls = dark ? "bg-white/10" : "bg-koenig-blue/10";
  const iconColorCls = dark ? "text-sky-300" : "text-koenig-blue";

  return (
    <div className={`flex flex-col overflow-hidden rounded-3xl p-6 shadow-md transition-shadow duration-300 hover:shadow-xl sm:p-7 ${dark ? "bg-koenig-navy" : "bg-white"}`}>
      <div className="mb-4 flex items-center justify-center gap-3.5">
        <span className={`flex h-12 w-12 flex-none items-center justify-center rounded-full ${dark ? "bg-koenig-blue/25 text-sky-300" : "bg-koenig-navy text-white"}`}>
          {icon}
        </span>
        <h3 className={`text-xl font-bold leading-tight ${dark ? "text-white" : "text-koenig-navy"}`}>{title}</h3>
      </div>
      <p className={`mb-5 text-center text-[15px] font-semibold leading-snug ${dark ? "text-sky-200" : "text-koenig-dark"}`}>{subheading}</p>

      <div className={`flex-1 border-t ${dark ? "border-white/15" : "border-koenig-border/70"}`}>
        {/* Format row */}
        <div className="py-1.5">
          <div className="flex items-center gap-2">
            <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-full ${iconCircleCls}`}>
              <Layers size={16} strokeWidth={2} className={iconColorCls} />
            </span>
            <p className={`text-[13px] leading-relaxed ${dark ? "text-white" : "text-koenig-navy"}`}>{formatLabel}</p>
          </div>
          <div className="mt-1.5 flex flex-wrap gap-2 pl-10">
            {FORMAT_PILLS.map(({ icon: PillIcon, label }) => (
              <span
                key={label}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${dark ? "bg-white/10 text-white" : "bg-koenig-blue/10 text-koenig-blue"}`}
              >
                <PillIcon size={13} strokeWidth={2} />
                {label}
              </span>
            ))}
          </div>
        </div>

        {benefits.map(({ icon: BenefitIcon, text }) => (
          <div key={text} className="flex items-center gap-2 py-1.5">
            <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-full ${iconCircleCls}`}>
              <BenefitIcon size={16} strokeWidth={2} className={iconColorCls} />
            </span>
            <p className={`text-[13px] leading-relaxed ${dark ? "text-white/90" : "text-koenig-navy"}`}>{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-6">{cta}</div>
    </div>
  );
}

export function AudienceCards({ courseTitle, courseCode }: { courseTitle: string; courseCode: string }) {
  return (
    <section
      className="bg-koenig-light px-[15px] sm:px-6 py-8 sm:py-12"
      style={{
        backgroundImage: "radial-gradient(#cfe3ee 1.3px, transparent 1.3px)",
        backgroundSize: "16px 16px",
      }}
    >
      <h2 className="mb-6 text-center text-2xl font-bold text-koenig-dark sm:mb-8">
        How would you like to learn?
      </h2>
      <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2">
        <AudienceCard
          icon={<User size={20} />}
          title="For Individuals"
          subheading="Pick the format that fits your schedule"
          formatLabel="Choose your format"
          benefits={INDIVIDUAL_BENEFITS}
          cta={
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href="#schedule"
                className="flex w-full sm:min-w-0 sm:flex-1 items-center justify-center gap-2 rounded-full border-2 border-koenig-blue px-5 py-3 text-sm font-bold text-koenig-blue transition hover:bg-koenig-blue/5"
              >
                View Schedules <span aria-hidden="true">→</span>
              </a>
              <RequestInfoModal
                courseTitle={courseTitle}
                courseCode={courseCode}
                triggerLabel="Request More Info →"
                triggerClassName="flex w-full sm:min-w-0 sm:flex-1 items-center justify-center gap-2 rounded-full bg-koenig-blue px-5 py-3 text-sm font-bold text-white shadow-lg shadow-koenig-blue/30 transition hover:bg-koenig-accent"
              />
            </div>
          }
        />
        <AudienceCard
          dark
          icon={<Users size={20} />}
          title="For Teams & Enterprises"
          subheading="Training built around your team, from needs assessment to certified outcomes"
          formatLabel="Choose your format, in your time zone"
          benefits={ENTERPRISE_BENEFITS}
          cta={
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <CorporateQuoteModal>
                <button
                  type="button"
                  className="flex w-full sm:min-w-0 sm:flex-1 items-center justify-center gap-2 rounded-full border-2 border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Explore Enterprise Training <span aria-hidden="true">→</span>
                </button>
              </CorporateQuoteModal>
              <CorporateQuoteModal>
                <button
                  type="button"
                  className="flex w-full sm:min-w-0 sm:flex-1 items-center justify-center gap-2 rounded-full bg-koenig-blue px-5 py-3 text-sm font-bold text-white shadow-lg shadow-koenig-blue/30 transition hover:bg-koenig-accent"
                >
                  Request More Info <span aria-hidden="true">→</span>
                </button>
              </CorporateQuoteModal>
            </div>
          }
        />
      </div>
    </section>
  );
}

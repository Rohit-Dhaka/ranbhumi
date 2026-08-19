
import {
  FileText,
  UserRound,
  Mail,
  MonitorSmartphone,
  ShieldCheck,
  CreditCard,
  Ban,
  RefreshCcw,
  Scale,
  ChevronRight,
} from "lucide-react";

const sections = [
  {
    id: "account",
    number: "01",
    title: "Application & Account Details",
  },
  {
    id: "eligibility",
    number: "02",
    title: "Eligibility & User Responsibility",
  },
  {
    id: "communication",
    number: "03",
    title: "Communications & Mailing List",
  },
  {
    id: "delivery",
    number: "04",
    title: "Digital Delivery",
  },
  {
    id: "payment",
    number: "05",
    title: "Payments",
  },
  {
    id: "acceptable-use",
    number: "06",
    title: "Acceptable Use",
  },
  {
    id: "termination",
    number: "07",
    title: "Account Suspension & Termination",
  },
  {
    id: "changes",
    number: "08",
    title: "Changes to Terms",
  },
  {
    id: "law",
    number: "09",
    title: "Governing Law",
  },
];

const TermsConditions = () => {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0D0D0D]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#E4E4E7] bg-white">
        <div className="pointer-events-none absolute left-1/2 top-[-180px] h-[450px] w-[700px] -translate-x-1/2 rounded-full bg-[#7C3AED]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/20 bg-[#F3E8FF] px-4 py-2 text-sm font-medium text-[#7C3AED]">
              <FileText size={16} />
              Legal Information
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-[#0D0D0D] sm:text-5xl lg:text-6xl">
              Terms & Conditions
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#52525B]">
              Please read these Terms & Conditions carefully before using
              Ranbhumi Institute's website, digital platform, courses, or
              services.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-[#71717A]">
              <span className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-[#7C3AED]" />
                Effective upon acceptance
              </span>

              <span className="hidden h-1 w-1 rounded-full bg-[#A1A1AA] sm:block" />

              <span>Ranbhumi Institute</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-8">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#71717A]">
                Contents
              </p>

              <nav className="space-y-1">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#52525B] transition-all hover:bg-white hover:text-[#0D0D0D] hover:shadow-sm"
                  >
                    <span className="w-6 text-xs text-[#A1A1AA] transition group-hover:text-[#7C3AED]">
                      {section.number}
                    </span>

                    <span className="flex-1">{section.title}</span>

                    <ChevronRight
                      size={14}
                      className="opacity-0 transition group-hover:translate-x-1 group-hover:text-[#7C3AED] group-hover:opacity-100"
                    />
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <article className="min-w-0">
            {/* Introduction */}
            <div className="mb-12 rounded-2xl border border-[#E4E4E7] bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-semibold text-[#0D0D0D]">
                Agreement to These Terms
              </h2>

              <p className="mt-4 text-base leading-8 text-[#52525B]">
                These Terms & Conditions govern your access to and use of the
                Ranbhumi Institute website, applications, courses, educational
                materials, digital content, and related services.
              </p>

              <p className="mt-4 text-base leading-8 text-[#52525B]">
                By accessing, registering for, purchasing, or using our
                services, you acknowledge that you have read, understood, and
                agreed to these Terms & Conditions.
              </p>

              <p className="mt-4 text-base leading-8 text-[#52525B]">
                If you do not agree with these terms, you should not use the
                website or services.
              </p>
            </div>

            {/* 01 */}
            <TermsSection
              id="account"
              number="01"
              title="Application & Account Details"
              icon={<UserRound size={21} />}
            >
              <p>
                Certain services offered by Ranbhumi Institute may require you
                to create an account. When creating an account, you agree to
                provide accurate, complete, and current information.
              </p>

              <InfoList
                items={[
                  "You are responsible for maintaining the confidentiality of your account credentials and password.",
                  "You are responsible for activities performed through your account.",
                  "You should not share your login credentials with unauthorized persons.",
                  "You must notify us if you believe your account has been accessed or used without authorization.",
                  "You are responsible for keeping your account information accurate and updated.",
                ]}
              />

              <p>
                Ranbhumi Institute reserves the right to refuse registration,
                restrict access, suspend accounts, or terminate accounts where
                reasonably necessary, including in cases of misuse, fraud,
                violation of these Terms, or unlawful activity.
              </p>
            </TermsSection>

            {/* 02 */}
            <TermsSection
              id="eligibility"
              number="02"
              title="Eligibility & User Responsibility"
              icon={<ShieldCheck size={21} />}
            >
              <p>
                Users must meet the applicable age requirements to independently
                create and operate an account.
              </p>

              <p>
                If you are under 18 years of age, you should use the services
                only with the involvement, consent, and supervision of a parent
                or legal guardian where required.
              </p>

              <InfoList
                items={[
                  "Do not provide false or misleading information.",
                  "Do not impersonate another person or organization.",
                  "Do not use another person's account without authorization.",
                  "Use the platform only for lawful educational and related purposes.",
                ]}
              />
            </TermsSection>

            {/* 03 */}
            <TermsSection
              id="communication"
              number="03"
              title="Communications & Mailing List"
              icon={<Mail size={21} />}
            >
              <p>
                When you register for or use our services, we may use the
                contact information you provide to send important
                service-related communications.
              </p>

              <p>
                Subject to your preferences and applicable law, we may also send
                information regarding courses, educational services, new
                features, announcements, offers, and other relevant updates.
              </p>

              <InfoList
                items={[
                  "Course and service updates",
                  "Account-related notifications",
                  "Important administrative communications",
                  "Educational announcements",
                  "Promotional communications where permitted",
                ]}
              />

              <div className="mt-6 rounded-xl border border-[#7C3AED]/20 bg-[#F3E8FF] p-5">
                <p className="text-sm leading-7 text-[#5B21B6]">
                  You may opt out of promotional communications using the
                  unsubscribe option provided in the communication or by
                  contacting Ranbhumi Institute. Essential account and
                  service-related messages may still be sent where necessary.
                </p>
              </div>
            </TermsSection>

            {/* 04 */}
            <TermsSection
              id="delivery"
              number="04"
              title="Digital Delivery"
              icon={<MonitorSmartphone size={21} />}
            >
              <p>
                Ranbhumi Institute currently provides digital and
                service-based educational offerings rather than physical
                products requiring shipping.
              </p>

              <p>
                Where a payment is made for a digital course, service,
                subscription, educational resource, or other online offering,
                access will generally be provided electronically.
              </p>

              <InfoList
                items={[
                  "Course access through the website or application",
                  "Online classes or learning sessions",
                  "Digital study materials",
                  "Account-based educational resources",
                  "Other electronically delivered services",
                ]}
              />

              <div className="mt-6 flex gap-4 rounded-xl border border-[#E4E4E7] bg-white p-5 shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F3E8FF] text-[#7C3AED]">
                  <MonitorSmartphone size={19} />
                </div>

                <div>
                  <p className="font-medium text-[#0D0D0D]">
                    No physical shipping
                  </p>

                  <p className="mt-1 text-sm leading-6 text-[#52525B]">
                    Unless specifically stated otherwise for a particular
                    offering, no physical product will be shipped to the User.
                  </p>
                </div>
              </div>
            </TermsSection>

            {/* 05 */}
            <TermsSection
              id="payment"
              number="05"
              title="Payments"
              icon={<CreditCard size={21} />}
            >
              <p>
                Certain courses, programs, subscriptions, or services may
                require payment.
              </p>

              <p>
                By making a payment, you confirm that you are authorized to use
                the selected payment method and agree to pay the applicable
                charges displayed at the time of purchase.
              </p>

              <p>
                Payment processing may be performed through authorized
                third-party payment service providers. Their respective terms
                and privacy practices may apply to payment transactions.
              </p>
            </TermsSection>

            {/* 06 */}
            <TermsSection
              id="acceptable-use"
              number="06"
              title="Acceptable Use"
              icon={<Ban size={21} />}
            >
              <p>
                Users must use the Website, applications, courses, and services
                responsibly and lawfully.
              </p>

              <InfoList
                items={[
                  "Do not attempt to gain unauthorized access to accounts, servers, systems, or restricted areas.",
                  "Do not interfere with the operation or security of the Website.",
                  "Do not upload malicious software, viruses, or harmful code.",
                  "Do not copy, redistribute, reproduce, or commercially exploit protected course materials without permission.",
                  "Do not use the services for fraudulent, abusive, or unlawful activities.",
                  "Do not attempt to bypass technical restrictions or access controls.",
                ]}
              />
            </TermsSection>

            {/* 07 */}
            <TermsSection
              id="termination"
              number="07"
              title="Account Suspension & Termination"
              icon={<Ban size={21} />}
            >
              <p>
                Ranbhumi Institute may restrict, suspend, or terminate access to
                an account or service where reasonably necessary.
              </p>

              <p>
                This may include circumstances involving violations of these
                Terms, fraudulent activity, security risks, unlawful use,
                unauthorized access, misuse of educational content, or conduct
                that may harm Ranbhumi Institute, its Users, or third parties.
              </p>
            </TermsSection>

            {/* 08 */}
            <TermsSection
              id="changes"
              number="08"
              title="Changes to These Terms"
              icon={<RefreshCcw size={21} />}
            >
              <p>
                Ranbhumi Institute may modify or update these Terms &
                Conditions from time to time to reflect changes to our
                services, operations, policies, or applicable requirements.
              </p>

              <p>
                Updated Terms may be published on the Website. Where
                appropriate, Users may also be notified of material changes.
              </p>

              <p>
                Continued use of the services following an update constitutes
                acceptance of the revised Terms, subject to applicable law.
              </p>
            </TermsSection>

            {/* 09 */}
            <TermsSection
              id="law"
              number="09"
              title="Governing Law"
              icon={<Scale size={21} />}
            >
              <p>
                These Terms & Conditions shall be interpreted and governed in
                accordance with applicable laws of India.
              </p>

              <p>
                Any dispute relating to these Terms shall be handled in
                accordance with the applicable legal and jurisdictional
                provisions governing Ranbhumi Institute and its services.
              </p>
            </TermsSection>

            {/* Bottom Notice */}
            <div className="mt-16 border-t border-[#E4E4E7] pt-8">
              <div className="rounded-2xl border border-[#7C3AED]/20 bg-gradient-to-br from-[#F3E8FF] to-white p-6 sm:p-8">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED]/10 text-[#7C3AED]">
                    <FileText size={20} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#0D0D0D]">
                      Questions about these terms?
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-[#52525B]">
                      If you have questions regarding these Terms & Conditions,
                      please contact Ranbhumi Institute through the official
                      contact information provided on our website.
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-8 text-center text-xs text-[#71717A]">
                © {new Date().getFullYear()} Ranbhumi Institute. All rights
                reserved.
              </p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
};

const TermsSection = ({ id, number, title, icon, children }) => {
  return (
    <section
      id={id}
      className="scroll-mt-8 border-b border-[#E4E4E7] py-10 first:pt-0"
    >
      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#7C3AED]/20 bg-[#F3E8FF] text-[#7C3AED]">
          {icon}
        </div>

        <div>
          <p className="mb-1 text-xs font-semibold tracking-[0.16em] text-[#7C3AED]">
            SECTION {number}
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-[#0D0D0D] sm:text-3xl">
            {title}
          </h2>
        </div>
      </div>

      <div className="space-y-5 text-[15px] leading-8 text-[#52525B]">
        {children}
      </div>
    </section>
  );
};

const InfoList = ({ items }) => {
  return (
    <ul className="space-y-3 pl-1">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C3AED]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
};

export default TermsConditions;
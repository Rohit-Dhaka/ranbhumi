import {
  ShieldCheck,
  Lock,
  Cookie,
  Database,
  UserCheck,
  Scale,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  FileText,
} from "lucide-react";

const sections = [
  { id: "collection", number: "01", title: "Collection of Information" },
  { id: "representation", number: "02", title: "Representation & Warranties" },
  { id: "purpose", number: "03", title: "Purpose & Use of Information" },
  { id: "sharing", number: "04", title: "Sharing of Information" },
  { id: "retention", number: "05", title: "Data Retention" },
  { id: "cookies", number: "06", title: "Cookies & Third-Party Links" },
  { id: "protection", number: "07", title: "Protection of Information" },
  { id: "optout", number: "08", title: "Opt-Out & Withdrawal" },
  { id: "grievance", number: "09", title: "Grievance Redressal" },
  { id: "updates", number: "10", title: "Updating of Policy" },
  { id: "law", number: "11", title: "Governing Law & Jurisdiction" },
  { id: "children", number: "12", title: "Use by Children" },
];

const PrivacyPolicy = () => {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0D0D0D]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#E4E4E7] bg-white">
        <div className="pointer-events-none absolute left-1/2 top-[-180px] h-[450px] w-[700px] -translate-x-1/2 rounded-full bg-[#7C3AED]/8 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/20 bg-[#F3E8FF] px-4 py-2 text-sm font-medium text-[#7C3AED]">
              <ShieldCheck size={16} />
              Privacy & Security
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-bold tracking-tight text-[#0D0D0D] sm:text-5xl lg:text-6xl">
              Privacy Policy
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#52525B]">
              Your privacy is important to us. This policy explains how
              Ranbhumi Institute collects, uses, protects, and manages your
              information when you use our website and services.
            </p>

            {/* Meta */}
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-[#71717A]">
              <span className="flex items-center gap-2">
                <FileText size={16} className="text-[#7C3AED]" />
                Effective upon acceptance
              </span>

              <span className="hidden h-1 w-1 rounded-full bg-[#A1A1AA] sm:block" />

              <span>Ranbhumi Institute</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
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
              <p className="text-base leading-8 text-[#52525B]">
                The user of this Website (“User”) agrees to be bound by the
                terms and conditions of this Privacy Policy (“Policy”). In the
                event the terms and conditions of this Policy are not agreeable
                to the User, the User is requested to refrain from using this
                Website.
              </p>

              <p className="mt-5 text-base leading-8 text-[#52525B]">
                Ranbhumi Institute is concerned about the privacy of the data
                and information of Users accessing the website{" "}
                <span className="font-medium text-[#7C3AED]">
                  www.ranbhumihisar.com
                </span>{" "}
                or the Ranbhumi Institute mobile applications.
              </p>

              <p className="mt-5 text-base leading-8 text-[#52525B]">
                This Policy is a legally binding document between the User and
                Ranbhumi Institute. The terms of this Policy will be effective
                upon the User’s acceptance of the same, directly or indirectly,
                in electronic form or through continued use of the Website.
              </p>
            </div>

            {/* 01 */}
            <PolicySection
              id="collection"
              number="01"
              title="Collection of Information"
              icon={<Database size={21} />}
            >
              <p>
                Ranbhumi Institute may collect personal and non-personal
                information during the User’s use of the Website, including
                information provided during registration, surveys,
                interactions, or other activities.
              </p>

              <SubHeading>1.1 Personal Information</SubHeading>

              <InfoList
                items={[
                  "Name of the User",
                  "Phone number (mobile, residence, or alternative)",
                  "Date of birth",
                  "Primary or alternative email address",
                  "Information received through social networking services used for registration, including name, profile picture, email address, friends list, and publicly available information",
                  "Information from the User's mobile device, where applicable, such as contact information",
                ]}
              />

              <SubHeading>1.2 Non-Personal Information</SubHeading>

              <InfoList
                items={[
                  "Details of the User's internet or telecom service provider",
                  "Location information",
                  "Type of internet browser being used",
                  "Other information required to access and operate the Website",
                ]}
              />

              <p>
                The duration and nature of the User’s use of the Website may
                also be logged and stored.
              </p>

              <p>
                Information may be collected and stored electronically.
                Ranbhumi Institute may also maintain physical records where
                reasonably required for operational or legal purposes.
              </p>

              <p>
                Information may be shared with third-party entities where
                necessary, subject to applicable requirements and reasonable
                security standards.
              </p>
            </PolicySection>

            {/* 02 */}
            <PolicySection
              id="representation"
              number="02"
              title="Representation & Warranties"
              icon={<UserCheck size={21} />}
            >
              <p>Every User represents and warrants that:</p>

              <InfoList
                items={[
                  "All information provided is true, correct, current, and updated.",
                  "The information provided does not violate any applicable law, agreement, decree, order, or judgment.",
                  "Any information belonging to a third party has been provided only with the appropriate authorization.",
                ]}
              />

              <p>
                Ranbhumi Institute represents that it will handle sensitive
                personal information only where such collection is lawful,
                necessary, and appropriate for the purpose for which it is
                collected.
              </p>

              <p>
                Ranbhumi Institute will make reasonable efforts to inform Users
                about the purpose of collecting information and the intended
                use or recipients of such information where applicable.
              </p>
            </PolicySection>

            {/* 03 */}
            <PolicySection
              id="purpose"
              number="03"
              title="Purpose & Use of Information"
              icon={<ShieldCheck size={21} />}
            >
              <p>
                Information collected or stored by the Website may be used for
                the following purposes:
              </p>

              <InfoList
                items={[
                  "Providing information about educational products and services.",
                  "Improving the Website and service offerings.",
                  "Conducting research, analytics, and surveys.",
                  "Implementing security practices to protect personal data.",
                  "Managing and administering User accounts.",
                  "Contacting Users regarding fraud, illegal activities, security issues, or breaches.",
                  "Communicating with Users when necessary to provide requested services.",
                  "Other lawful purposes consistent with this Policy.",
                ]}
              />
            </PolicySection>

            {/* 04 */}
            <PolicySection
              id="sharing"
              number="04"
              title="Sharing of Information"
              icon={<UserCheck size={21} />}
            >
              <p>
                Ranbhumi Institute may share information collected from Users
                with affiliates, employees, service providers, institutions,
                and other authorized parties where necessary for legitimate
                operational purposes.
              </p>

              <p>
                Information may also be disclosed where required or permitted
                by applicable law, including requests from legal, judicial,
                quasi-judicial, regulatory, or law-enforcement authorities.
              </p>
            </PolicySection>

            {/* 05 */}
            <PolicySection
              id="retention"
              number="05"
              title="Data Retention"
              icon={<Database size={21} />}
            >
              <p>
                Ranbhumi Institute shall retain information for as long as is
                reasonably necessary for the purposes for which the information
                was collected, including operational, contractual, legal, and
                security requirements.
              </p>

              <div className="mt-6 rounded-xl border border-[#7C3AED]/20 bg-[#F3E8FF] p-5">
                <p className="text-sm leading-7 text-[#5B21B6]">
                  Information relating to chats and student-side test attempts
                  is intended to be retained for a period of 2 years from the
                  date of receipt, after which it may be deleted from Ranbhumi
                  Institute's servers and databases, subject to applicable
                  legal or operational requirements.
                </p>
              </div>
            </PolicySection>

            {/* 06 */}
            <PolicySection
              id="cookies"
              number="06"
              title="Cookies & Third-Party Links"
              icon={<Cookie size={21} />}
            >
              <p>
                The Website may use cookies and similar technologies to
                recognize browsers, maintain preferences, support login
                functionality, understand usage patterns, and improve the
                Website and services.
              </p>

              <p>
                Most web browsers are initially configured to accept cookies.
                Users may modify their browser settings to reject cookies or
                receive notifications when cookies are being used.
              </p>

              <p>
                The Website may contain links to third-party websites. Ranbhumi
                Institute is not responsible for the privacy practices or
                content of third-party websites.
              </p>
            </PolicySection>

            {/* 07 */}
            <PolicySection
              id="protection"
              number="07"
              title="Protection of Information"
              icon={<Lock size={21} />}
            >
              <p>
                Ranbhumi Institute understands the importance of protecting
                information provided by or collected from Users and will make
                reasonable efforts to implement appropriate technical,
                administrative, physical, and organizational security measures.
              </p>

              <p>
                Reasonable efforts will be made to protect information against
                unauthorized, illegal, or fraudulent use by third parties.
              </p>

              <p>
                Where applicable, Ranbhumi Institute may use encryption,
                HTTPS-secured communication, access controls, and other
                security mechanisms to protect User information.
              </p>

              <p>
                Access to User information shall be limited to authorized
                personnel and service providers who require such information to
                perform legitimate functions.
              </p>

              <p>
                However, no Internet transmission or storage system can be
                guaranteed to be completely secure. Ranbhumi Institute shall
                not be responsible for unauthorized disclosure caused by events
                outside its reasonable control.
              </p>

              <p>
                Information shall be processed in accordance with applicable
                laws and used for the purposes for which it was collected,
                subject to this Policy.
              </p>
            </PolicySection>

            {/* 08 */}
            <PolicySection
              id="optout"
              number="08"
              title="Opt-Out & Withdrawal of Information"
              icon={<UserCheck size={21} />}
            >
              <p>
                Users may choose not to provide certain information. Where
                applicable, Users may also request withdrawal or deletion of
                information previously provided or collected.
              </p>

              <p>
                Requests may be submitted to the Grievance Officer using the
                contact details provided in Section 09.
              </p>

              <p>
                Following withdrawal or deletion, Ranbhumi Institute may
                continue or discontinue certain services where the requested
                information is necessary to provide those services or where
                retention is required by law.
              </p>
            </PolicySection>

            {/* 09 */}
            <PolicySection
              id="grievance"
              number="09"
              title="Grievance Redressal"
              icon={<Mail size={21} />}
            >
              <p>
                Users may report privacy concerns, information breaches,
                identity theft, or other grievances relating to information
                shared, collected, stored, or processed by Ranbhumi Institute.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <ContactCard
                  icon={<UserCheck size={18} />}
                  label="Grievance Redressal"
                  value="Attn: Ranjeet"
                />

                <ContactCard
                  icon={<Phone size={18} />}
                  label="Phone"
                  value="+91-9991444910"
                />

                <ContactCard
                  icon={<Mail size={18} />}
                  label="Email"
                  value="Ranbhumi2011@gmail.com"
                />

                <ContactCard
                  icon={<MapPin size={18} />}
                  label="Address"
                  value="Ranbhumi Banking SSC, Red Square Market, Behind Miraj Cinema, Opposite Bimal Jain Hospital, Basement of Punjab National Bank, 52 Kamla Nagar Rd, Mehta Nagar, Hisar, Haryana 125001"
                />
              </div>
            </PolicySection>

            {/* 10 */}
            <PolicySection
              id="updates"
              number="10"
              title="Updating of Policy"
              icon={<FileText size={21} />}
            >
              <p>
                Ranbhumi Institute reserves the right to modify or update this
                Policy from time to time.
              </p>

              <p>
                Where changes materially affect existing User rights, reasonable
                efforts may be made to notify Users. Updated versions of the
                Policy will become effective when posted on the Website, unless
                otherwise stated.
              </p>

              <p>
                Continued use of the Website following an update constitutes
                acknowledgment of the updated Policy, subject to applicable
                law.
              </p>
            </PolicySection>

            {/* 11 */}
            <PolicySection
              id="law"
              number="11"
              title="Governing Law & Jurisdiction"
              icon={<Scale size={21} />}
            >
              <p>
                Any dispute arising in connection with this Policy shall be
                handled in accordance with applicable Indian laws and the
                applicable provisions of the Arbitration and Conciliation Act,
                1996, where arbitration is applicable.
              </p>

              <p>
                The language of arbitration proceedings, where applicable,
                shall be English. The proposed seat and place of arbitration
                shall be New Delhi, India.
              </p>

              <p>
                This Policy shall be governed by the laws of India, subject to
                applicable legal requirements.
              </p>
            </PolicySection>

            {/* 12 */}
            <PolicySection
              id="children"
              number="12"
              title="Use of the Website by Children"
              icon={<UserCheck size={21} />}
            >
              <p>
                Users must meet the applicable age requirements to register and
                use the Website.
              </p>

              <p>
                Where a minor or child uses the Website, such access should be
                provided with the consent, involvement, and supervision of a
                parent or legal guardian where required by applicable law.
              </p>

              <p>
                Ranbhumi Institute does not knowingly seek to collect personal
                information from children in circumstances where such collection
                is prohibited by applicable law.
              </p>

              <p>
                If a parent or legal guardian believes that a child has provided
                personal information without the required consent, they may
                contact us using the details provided below.
              </p>

              <div className="mt-7 rounded-2xl border border-[#E4E4E7] bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold text-[#0D0D0D]">
                  Parent / Guardian Contact
                </p>

                <a
                  href="mailto:Ranbhumi2011@gmail.com"
                  className="mt-2 inline-flex items-center gap-2 text-sm text-[#7C3AED] hover:text-[#6D28D9]"
                >
                  <Mail size={15} />
                  Ranbhumi2011@gmail.com
                </a>
              </div>
            </PolicySection>

            {/* Bottom Notice */}
            <div className="mt-16 border-t border-[#E4E4E7] pt-8">
              <div className="rounded-2xl border border-[#7C3AED]/20 bg-gradient-to-br from-[#F3E8FF] to-white p-6 sm:p-8">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED]/10 text-[#7C3AED]">
                    <ShieldCheck size={20} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#0D0D0D]">
                      Your privacy matters
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-[#52525B]">
                      If you have questions about this Privacy Policy or how
                      your information is handled, please contact Ranbhumi
                      Institute using the grievance contact details above.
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

const PolicySection = ({ id, number, title, icon, children }) => {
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

const SubHeading = ({ children }) => {
  return (
    <h3 className="pt-3 text-base font-semibold text-[#0D0D0D]">
      {children}
    </h3>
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

const ContactCard = ({ icon, label, value }) => {
  return (
    <div className="rounded-xl border border-[#E4E4E7] bg-white p-5 shadow-sm transition hover:border-[#7C3AED]/30 hover:shadow-md">
      <div className="flex items-center gap-2 text-[#7C3AED]">
        {icon}

        <span className="text-xs font-semibold uppercase tracking-wider">
          {label}
        </span>
      </div>

      <p className="mt-3 break-words text-sm leading-6 text-[#52525B]">
        {value}
      </p>
    </div>
  );
};

export default PrivacyPolicy;
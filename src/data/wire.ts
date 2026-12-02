// Public, source-attributed Wire incident files.
// Future videos: populate rumbleUrl after uploading to Rumble. Never commit MP4s here.
// Dates are intentionally separate: a news update is not the date an attack occurred.
export interface WireIncident {
  slug: string;
  number: string;
  title: string;
  subject: string;
  region: string;
  sector: string;
  category: string;
  status: string;
  statusKind: "confirmed" | "investigating" | "reported";
  // Mythadis publication timestamps; independent of incident/disclosure dates.
  publishedAt: string;
  editorialUpdatedAt?: string;
  reportedAt: string;
  reportedLabel: string;
  updatedLabel: string;
  attackDateLabel: string;
  tvLabel: string;
  summary: string;
  whatHappened: string[];
  unknowns: string;
  mightHaveHelped: string;
  homeImpact: string;
  sources: { label: string; url: string }[];
  rumbleUrl: string | null;
  xUrl: string | null;
}

export const wireIncidents: WireIncident[] = [
  {
    slug: "tzrat-android-screen-streaming-malware",
    number: "004",
    title: "Android malware beware: TZRat can secretly stream your screen",
    subject: "TZRat Android remote-access trojan",
    region: "Romania and United Arab Emirates",
    sector: "Android mobile devices",
    category: "Remote-access malware / screen surveillance / credential theft",
    status: "Confirmed malware activity",
    statusKind: "confirmed",
    publishedAt: "2026-12-02",
    editorialUpdatedAt: "2026-12-02",
    reportedAt: "2026-12-01",
    reportedLabel: "1 December 2026",
    updatedLabel: "1 December 2026 — ESET disclosure",
    attackDateLabel: "Observed September–October 2026",
    tvLabel: "ANDROID MALWARE",
    summary: "ESET discovered TZRat, Android malware posing as Chrome that can secretly stream an infected phone's screen, capture credentials and allow remote control. Activity was observed in Romania and the UAE.",
    whatHappened: [
      "In research published on 1 December 2026, ESET described TZRat, an Android remote-access trojan first discovered in September. ESET observed later activity on devices in Romania and the United Arab Emirates in late September and early October. The malicious app impersonated Google Chrome; researchers did not establish how it was distributed.",
      "ESET found that TZRat can abuse Android Accessibility Services and Android Debug Bridge to gain control of an infected device. It uses the legitimate scrcpy screen-mirroring tool to relay the phone's display without the usual screen-sharing notice. Researchers also documented keylogging, screen recording and commands that can capture lock-screen credentials and interact with apps.",
      "ESET reported that TZRat had not been distributed through Google Play. It said that Google Play Protect, enabled by default on Android devices with Google Play Services, protects against known versions of the malware."
    ],
    unknowns: "Researchers had not established the initial distribution method, the number of infected devices, total financial losses or the operators' precise identity. ESET assessed a Chinese-speaking threat actor with medium confidence based on code and administration-panel clues; this is an assessment, not confirmed attribution. A possible infrastructure overlap with other activity does not prove common control.",
    mightHaveHelped: "Restricting installation of untrusted apps, monitoring unexpected Accessibility privileges and wireless-debugging pairings, and detecting unusual remote-control behaviour could reduce the risk of similar compromises. Keeping mobile threat protection enabled and limiting developer features when they are not needed may also help. These measures are general defensive possibilities, not proof that every infection would have been blocked.",
    homeImpact: "An infected Android phone could expose banking activity, personal messages and passwords even when the home Wi-Fi itself is secure. Avoid unofficial Chrome downloads, examine unexpected Accessibility permission requests, keep Google Play Protect active and disable wireless debugging when unused. If compromise is suspected, use a trusted device to secure important accounts and seek reputable device-cleanup guidance.",
    sources: [
      { label: "ESET Research — Silent takeover: New Android malware secretly streams screens (1 Dec 2026)", url: "https://www.eset.com/blog/en/research/silent-takeover-new-android-malware-secretly-streams-screens/" },
      { label: "ESET newsroom — TZRat discovery and technical summary (1 Dec 2026)", url: "https://www.eset.com/us/about/newsroom/research/eset-research-android-malware-tzrat-streams-screens/" },
      { label: "The Record — Android malware campaign reporting (1 Dec 2026)", url: "https://therecord.media/android-malware-chinese-speaking-hackers-financial-motvation" }
    ],
    rumbleUrl: "https://rumble.com/v7j95gi-android-malware-beware.html",
    xUrl: null
  },

  {
    slug: "college-board-account-security-incident",
    number: "003",
    title: "College Board investigates account and CSS Profile security incident",
    subject: "College Board",
    region: "United States",
    sector: "Education",
    category: "Unauthorised account and application-system access",
    status: "Confirmed activity",
    statusKind: "confirmed",
    publishedAt: "2026-12-01",
    editorialUpdatedAt: "2026-12-01",
    reportedAt: "2026-11-27",
    reportedLabel: "27 November 2026",
    updatedLabel: "29 November 2026",
    attackDateLabel: "Not publicly established",
    tvLabel: "COLLEGE BOARD",
    summary: "College Board disclosed unauthorised activity affecting account-creation and CSS Profile systems. Some basic account data was accessible and password resets were initiated in certain cases.",
    whatHappened: [
      "College Board said that unauthorised activity affected systems used to create accounts and submit CSS Profile financial-aid applications. The activity permitted access to basic account information for a subset of users and allowed password resets to be initiated in certain cases.",
      "The organisation disabled new account creation and temporarily suspended CSS Profile while it investigated. It said it had no evidence at that stage of improper access to its repository of test scores and content. Its published update is dated 29 November."
    ],
    unknowns: "The complete intrusion path, precise number of affected accounts, duration of access, and full consequences for financial-aid data were not established in the cited update. College Board described possible use of sophisticated AI tools as a preliminary assessment, not a proven technical attribution.",
    mightHaveHelped: "Restricting access to sensitive account-management functions, monitoring unusual password-reset activity, and separating application services could reduce the impact of a similar incident. Additional verification for risky account changes may also help. Which controls were in place, or would have changed this event, is not established by the public information.",
    homeImpact: "Families applying for college aid can face disruption, account lockouts and convincing impersonation attempts after a widely reported incident. Go directly to the official College Board website rather than following unexpected reset links. Protect your email account with a unique password and multifactor authentication, because it is often used to recover other accounts.",
    sources: [
      { label: "College Board — Security Incident Updates", url: "https://newsroom.collegeboard.org/securityupdate" },
      { label: "Reuters — incident reporting", url: "https://www.reuters.com/world/us/cyberattack-sat-administrator-college-board-exposed-user-data-organization-says-2026-11-28/" }
    ],
    rumbleUrl: "https://rumble.com/v7j7n70-student-accounts-attacked.html",
    xUrl: null
  },
  {
    slug: "flight-centre-third-party-booking-investigation",
    number: "002",
    title: "Flight Centre investigates third-party accommodation booking incident",
    subject: "Flight Centre Travel Group",
    region: "Australia",
    sector: "Travel and tourism",
    category: "Third-party system compromise under investigation",
    status: "Under investigation",
    statusKind: "investigating",
    publishedAt: "2026-12-01",
    editorialUpdatedAt: "2026-12-01",
    reportedAt: "2026-11-26",
    reportedLabel: "26 November 2026",
    updatedLabel: "26 November 2026",
    attackDateLabel: "Not disclosed",
    tvLabel: "FLIGHT CENTRE",
    summary: "Flight Centre disclosed suspicious activity in an external accommodation booking system. Customer records may have been accessed; the scope of any extraction remained uncertain.",
    whatHappened: [
      "Flight Centre told the Australian Securities Exchange that it was investigating unusual activity in a third-party accommodation booking system used by some leisure travel brands. It engaged Mandiant and worked with the vendor to investigate and contain the activity.",
      "The company said a significant number of customer records in the affected system may have been accessed. It had not determined how many were extracted. Its initial review indicated that most involved customer names, some with basic travel information; a smaller portion might include additional personal details. It had not identified access to payment or bank details at that point."
    ],
    unknowns: "The initial access method, the number of records actually extracted, the number of affected people, and attacker identity had not been established in the company's 26 November statement.",
    mightHaveHelped: "Restricting third-party access, reducing retained customer data and monitoring unusual database activity could have limited the consequences of an accommodation-platform compromise. Isolating booking services from unrelated systems may also reduce exposure. These are general defensive possibilities, not claims that Flight Centre or its vendor lacked particular safeguards.",
    homeImpact: "Travel details can make fraudulent booking messages appear convincing. Independently confirm unexpected requests to change a reservation, share passport details or make a payment through an official channel. A household network can be secure while personal information held by a travel company remains exposed through a third-party provider.",
    sources: [
      { label: "Flight Centre — ASX disclosure, 26 November 2026", url: "https://announcements.asx.com.au/asxpdf/20261126/pdf/07731r59zrz6zd.pdf" }
    ],
    rumbleUrl: "https://rumble.com/v7j7ncs-careful-of-your-travel-bookings.html",
    xUrl: null
  },
  {
    slug: "glinet-goodcloud-remote-management-incident",
    number: "001",
    title: "GL.iNet responds to GoodCloud remote-management compromise",
    subject: "GL.iNet",
    region: "International",
    sector: "Networking and connected devices",
    category: "Cloud-managed router and KVM compromise",
    status: "Confirmed activity",
    statusKind: "confirmed",
    publishedAt: "2026-12-01",
    editorialUpdatedAt: "2026-12-01",
    reportedAt: "2026-11-20",
    reportedLabel: "20 November 2026",
    updatedLabel: "26 November 2026",
    attackDateLabel: "Identified 20 November 2026",
    tvLabel: "GOODCLOUD",
    summary: "GL.iNet reported unauthorised access to some routers and KVM devices connected to GoodCloud and published security updates and remediation guidance.",
    whatHappened: [
      "GL.iNet identified unauthorised access affecting some routers and KVM devices that used its GoodCloud remote-management service. The company said it blocked the identified attack path on 20 November 2026.",
      "Its security advisory, updated 26 November, discusses a firmware response and additional malware-cleanup guidance. The company said devices that never connected to GoodCloud were not exposed through this identified attack path."
    ],
    unknowns: "The full affected-device population, how individual customer environments were impacted, and whether every potentially compromised device has been remediated were not fully established by the public notices.",
    mightHaveHelped: "Limiting the reach of remote administration services, separating management access from normal device traffic and monitoring unexpected configuration or process changes may help contain attacks of this type. Applying vendor remediation instructions matters, but closing a remote-access flaw is not always equivalent to proving that an already affected device is clean.",
    homeImpact: "A compromised router or remotely managed device can affect an entire household, not just one computer. Owners of potentially affected GL.iNet devices should check the company's official security notice and follow the model-specific remediation guidance. Disable remote-management features you do not need and review connected-device access after an incident.",
    sources: [
      { label: "GL.iNet — GoodCloud security notice and updates", url: "https://www.gl-inet.com/blogs/blog/glinet-security-notice-2026-11-20" },
      { label: "GL.iNet — official community announcement", url: "https://forum.gl-inet.com/t/security-notice-goodcloud-remote-management-incident/73056" }
    ],
    rumbleUrl: "https://rumble.com/v7j7n1s-good-cloud-compromised.html",
    xUrl: null
  }
];

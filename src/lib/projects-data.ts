export type ProjectCategory = "infrastructure" | "product" | "training";

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: "infrastructure", label: "Cloud & Infrastructure" },
  { id: "product", label: "Product" },
  { id: "training", label: "Training" },
];

// Inline SVG diagrams (src/components/diagrams.tsx); no real addresses.
export type DiagramKey = "network-zones" | "storage-rebuild" | "monitoring";

export type CaseStudy = {
  slug: string;
  categories: ProjectCategory[];
  diagram?: DiagramKey;
  title: string;
  role: string;
  period: string;
  summary: string;
  problem: string;
  approach: string[];
  outcome: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  // Paths under /public, e.g. "/projects/venus-aesthetics/booking.png".
  // Empty until real screenshots are captured from the live deployments.
  images?: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "network-segmentation",
    categories: ["infrastructure"],
    diagram: "network-zones",
    title: "Seven security zones for a home network, with drift detection",
    role: "Design, build, testing & documentation (solo)",
    period: "Oct — Dec 2026",
    summary:
      "Turned a flat network mixing admin PCs, a public web server, a photo NAS, IoT and guests into seven isolated VLAN zones with 21 ordered stateful rules, tested from every zone and watched for drift by a self-built portal.",
    problem:
      "Every device shared one ISP router: a compromised smart TV, guest phone or the internet-facing web server could reach the NAS holding the only copy of the family photos. On top of that: three ISP lines that should fail over, frequent power cuts and a small budget.",
    approach: [
      "Designed seven zones as VLANs (Management, Trusted, IoT, Guest, Lab, DMZ, Storage) with all policy on the gateway, because the managed switch has no ACLs.",
      "Built default-deny between zones with stateful rules: each zone gets one block rule, and narrow permits sit above the deny they carve from (for example Trusted to the NAS file shares only).",
      "Limited the web server and the NAS to an internet allow-list (HTTP/S, NTP, tunnel ports) and blocked every zone from the ISP routers' and the gateway's admin pages.",
      "Proved each rule from inside each zone, bound to the wired interface after finding that a multi-homed test laptop produced convincing false passes over Wi-Fi.",
      "Wrote a containerised Node.js portal that compares the live rules, groups and DHCP reservations with a reference in Git, field by field and including rule order, and raises critical alerts on any drift.",
      "Extended it with network-wide DNS filtering: when the controller refused a LAN DNS server, devices got the local filter plus a filtered public fallback through DHCP, tested with the filter host dead before roll-out.",
    ],
    outcome: [
      "7 isolated zones and 21 ordered stateful rules, all verified by tests; reference configuration in Git with automatic drift alerts.",
      "The public web server and the NAS cannot start connections to any other zone and only reach the internet on an allow-list.",
      "Ad and tracker blocking for the house that keeps working if the filter host fails (first lookup ~2.8 s, then normal).",
    ],
    stack: [
      "VLANs / 802.1Q",
      "Stateful firewall rules",
      "TP-Link Omada",
      "Node.js",
      "Docker",
      "AdGuard Home",
      "Tailscale",
    ],
  },
  {
    slug: "nas-storage-rebuild",
    categories: ["infrastructure"],
    diagram: "storage-rebuild",
    title: "Rebuilding a NAS pool with no spare ports, and proving no file was lost",
    role: "Planning, execution & verification (solo)",
    period: "Nov — Dec 2026",
    summary:
      "Migrated ~490,000 irreplaceable files from a 75%-full ZFS mirror to a three-disk RAIDZ1 on a machine with all four SATA ports in use, never holding fewer than two verified copies.",
    problem:
      "The family photo archive sat on a 1 TB mirror more than 75% full. The NAS had exactly four SATA ports, all in use, ZFS cannot turn a mirror into RAIDZ in place, the drives were old or used, and the budget allowed one extra 1 TB disk.",
    approach: [
      "Made a verified second copy on an external disk first (counts and bytes per folder plus 300 random SHA-256 checksums) and topped it up on the day.",
      "Freed one port at a time by detaching mirror members, and burned in the new drive with a full SMART long test, which revealed it was a relabelled used drive sold as new.",
      "Built the new RAIDZ1 degraded on purpose with a sparse file as a placeholder member, then took the placeholder offline and deleted it.",
      "Copied with ZFS snapshots and send/receive as a systemd unit, so it survived the admin's browser closing, preserving permissions and ACLs.",
      "Verified by content before destroying anything: identical file counts, bytes and name lists, and 300 of 300 checksums; caught and worked around a bug in my own logging (exit codes lost to a command substitution).",
      "Swapped the last disk in for the placeholder, resilvered, and renamed the pool to the old name so no share, task or path had to change.",
    ],
    outcome: [
      "Usable space from 1 TB (~75% full) to ~1.8 TB (~29% full) with one-disk fault tolerance kept, for the price of one 1 TB drive.",
      "Zero files lost: 493,319 files and 578,752,039,891 bytes identical; resilver and scrub with 0 errors.",
      "Disk monitoring added the same week flagged a worn drive on the second pool; its data was replicated to the new pool within hours.",
    ],
    stack: ["ZFS", "TrueNAS SCALE", "Bash", "systemd", "SMART", "JSON-RPC API"],
  },
  {
    slug: "monitoring-and-alerting",
    categories: ["infrastructure"],
    diagram: "monitoring",
    title: "From \u201csomeone notices eventually\u201d to phone alerts in three minutes",
    role: "Design, build & testing (solo)",
    period: "Nov — Dec 2026",
    summary:
      "Added service checks, disk-health monitoring and storage alerts that report to one Telegram channel, without opening a single new firewall hole, and tested every alert path end to end.",
    problem:
      "A dashboard showed status, but nobody was told when something broke: a stopped backup, a failing disk or a dead internet line was only noticed when someone looked, while several disks were old and one pool ran on a single worn drive.",
    approach: [
      "Three layers, one channel: Uptime Kuma (15 checks every minute), Scrutiny (SMART history for six disks, including a remote collector) and the NAS's own alerts, all to a Telegram bot.",
      "Alert after three consecutive failures with a recovery message, so short blips never page anyone.",
      "Ran the monitor on the host network with its UI on loopback only, so it needed no firewall changes and is not reachable from the network.",
      "Alerted on real SMART failures only, after statistical rules misread an SSD and repeated warnings for a drive that was already protected by replication.",
      "Tested each path by breaking things on purpose; found and fixed a stale collector image tag that silently sent nothing.",
      "Handled a leaked bot token properly: revoked, replaced in all three tools, verified, and changed the process.",
    ],
    outcome: [
      "Time to know about an outage: from whenever someone looks to about three minutes.",
      "15 service checks, 6 disks and the storage platform report to one phone channel; every alert path tested.",
      "Known gaps written down rather than hidden, with a planned fix.",
    ],
    stack: ["Uptime Kuma", "Scrutiny", "TrueNAS", "Telegram", "Docker", "ufw"],
  },
  {
    slug: "venus-aesthetics",
    categories: ["product", "infrastructure"],
    title: "Venus Aesthetics — booking & business platform",
    role: "Product manager & full-stack engineer",
    period: "2026",
    summary:
      "A real client's makeup artistry business, taken from a requirements doc to a live booking engine and admin dashboard running on self-hosted infrastructure.",
    problem:
      "A working makeup artist needed a public booking flow and a way to manage services, availability, and client bookings without relying on back-and-forth messaging. Early discovery corrected an initial assumption going in — this is a makeup artistry business, not a spa — which shaped the service catalog, the consultation-required flow for bridal work, and the tone of the public site.",
    approach: [
      "Ran client discovery against a real requirements document, rebuilding the service catalog and booking rules around how the business actually operates rather than a generic template.",
      "Designed a live-slot booking engine (Next.js App Router + Postgres via Drizzle) that computes open slots from availability rules, blackout dates, service duration, and a minimum-notice window, with bridal/photoshoot bookings routed into a consultation-required path instead of a self-serve slot.",
      "Built a two-person admin dashboard behind Clerk-gated auth (role-based, no public sign-up) covering services, availability, bookings, gallery, testimonials, and clients — all as real CRUD against the production database, not a mocked demo.",
      "Chose to self-host Postgres and file storage on the client's existing Linux box instead of managed services (Neon, Vercel Blob) to cut ongoing cost, which meant owning the operational tradeoffs directly: database-role/schema-ownership issues on Postgres 15+, a deploy script that preserves `.env` and upload directories across redeploys, and systemd-managed app processes.",
      "Guarded the booking write path with a database transaction that re-checks for slot conflicts at insert time, so two people booking the same slot simultaneously can't both win.",
    ],
    outcome: [
      "A live public booking flow and a fully functional two-person admin dashboard, both verified end-to-end against the real production database at every phase rather than demoed against mock data.",
      "Self-hosted infrastructure (Postgres, file storage, app hosting) running at a fraction of the cost of an equivalent managed-service stack.",
      "Public site and admin dashboard both live and in active use.",
    ],
    stack: [
      "Next.js (App Router)",
      "TypeScript",
      "Tailwind CSS",
      "Drizzle ORM",
      "Postgres (self-hosted)",
      "Clerk",
      "Linux / systemd",
    ],
  },
  {
    slug: "azubi-learner-automation",
    categories: ["product", "training"],
    title: "Learner-tracking automation at Azubi Africa",
    role: "Product Manager, Community and Courses",
    period: "Sep 2021 — Jul 2023",
    summary:
      "Co-designed curriculum and learner-tracking automation that cut dropout rates by over 50% across Azubi Africa's technical training programs.",
    problem:
      // Pending: real detail on the specific dropout drivers and the shape of
      // the automation only Paul has — drafted from resume content, flag for
      // his review/expansion before this goes live.
      "Azubi Africa's technical training programs were losing learners partway through the curriculum, and the team lacked a systematic way to spot at-risk learners early enough to intervene.",
    approach: [
      "Co-designed a revised curriculum structure alongside learner-tracking automation to surface engagement and progress signals earlier in the program.",
      // Pending: what the automation actually tracked and how trainers acted
      // on it — fill in with the real workflow.
      "Used those signals to guide trainer intervention and support for at-risk learners before they disengaged.",
      "Managed a team of trainers and technical talent delivering the revised curriculum.",
    ],
    outcome: [
      "Cut dropout rates by over 50% across the programs this applied to.",
      "Grew community reach on LinkedIn by 1000% over the same period.",
    ],
    stack: ["Curriculum design", "Program management", "Learner analytics"],
  },
];

import type { DiagramKey } from "@/lib/projects-data";

// Simple architecture diagrams for the homelab case studies. Inline SVG using
// currentColor so they follow light/dark mode. Deliberately no real addresses,
// hostnames or device names.

const box = "fill-none stroke-current";
const text = "fill-current text-[11px]";

function NetworkZones() {
  const zones = [
    { name: "Management", note: "admin PCs, controller" },
    { name: "Trusted", note: "family PCs" },
    { name: "IoT", note: "TV, logger" },
    { name: "Guest", note: "visitors, isolated" },
    { name: "Lab", note: "Modbus, no internet" },
    { name: "DMZ", note: "web server, public" },
    { name: "Storage", note: "NAS" },
  ];
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="Seven VLAN zones behind one gateway firewall" className="h-auto w-full">
      <rect x="230" y="12" width="180" height="40" rx="8" className={box} />
      <text x="320" y="37" textAnchor="middle" className={text}>3 ISP lines (failover)</text>
      <line x1="320" y1="52" x2="320" y2="82" className="stroke-current" />
      <rect x="200" y="82" width="240" height="46" rx="8" className={box} strokeWidth="2" />
      <text x="320" y="102" textAnchor="middle" className={`${text} font-semibold`}>Gateway: stateful firewall</text>
      <text x="320" y="119" textAnchor="middle" className={`${text} opacity-70`}>21 ordered rules, default deny between zones</text>
      <line x1="320" y1="128" x2="320" y2="150" className="stroke-current" />
      <line x1="46" y1="150" x2="586" y2="150" className="stroke-current" />
      {zones.map((z, i) => {
        const x = 8 + i * 90;
        return (
          <g key={z.name}>
            <line x1={x + 38} y1="150" x2={x + 38} y2="172" className="stroke-current" />
            <rect x={x} y="172" width="76" height="70" rx="8" className={box} />
            <text x={x + 38} y="196" textAnchor="middle" className={`${text} font-semibold`}>{z.name}</text>
            <text x={x + 38} y="214" textAnchor="middle" className={`${text} opacity-70`}>{z.note.split(", ")[0]}</text>
            {z.note.split(", ")[1] && (
              <text x={x + 38} y="229" textAnchor="middle" className={`${text} opacity-70`}>{z.note.split(", ")[1]}</text>
            )}
          </g>
        );
      })}
      <text x="320" y="276" textAnchor="middle" className={`${text} opacity-70`}>
        One VLAN per zone · narrow permits above each block · servers egress on an allow-list
      </text>
      <text x="320" y="292" textAnchor="middle" className={`${text} opacity-70`}>
        Live rules compared with a Git reference by a drift-detection portal
      </text>
    </svg>
  );
}

function StorageRebuild() {
  return (
    <svg viewBox="0 0 640 260" role="img" aria-label="Mirror of two disks migrated to a three-disk RAIDZ1 using a placeholder member" className="h-auto w-full">
      <text x="110" y="24" textAnchor="middle" className={`${text} font-semibold`}>Before</text>
      <rect x="20" y="36" width="180" height="96" rx="8" className={box} />
      <text x="110" y="56" textAnchor="middle" className={text}>Mirror: 2 × 1 TB</text>
      <rect x="40" y="68" width="60" height="44" rx="6" className={box} />
      <rect x="120" y="68" width="60" height="44" rx="6" className={box} />
      <text x="110" y="150" textAnchor="middle" className={`${text} opacity-70`}>1 TB usable · 75% full</text>

      <line x1="210" y1="84" x2="250" y2="84" className="stroke-current" markerEnd="url(#arrow)" />
      <text x="320" y="24" textAnchor="middle" className={`${text} font-semibold`}>During</text>
      <rect x="250" y="36" width="140" height="96" rx="8" className={box} strokeDasharray="5 4" />
      <text x="320" y="56" textAnchor="middle" className={text}>RAIDZ1, degraded</text>
      <rect x="262" y="68" width="34" height="44" rx="6" className={box} />
      <rect x="303" y="68" width="34" height="44" rx="6" className={box} />
      <rect x="344" y="68" width="34" height="44" rx="6" className={box} strokeDasharray="3 3" />
      <text x="361" y="124" textAnchor="middle" className={`${text} opacity-70`}>file</text>
      <text x="320" y="150" textAnchor="middle" className={`${text} opacity-70`}>sparse placeholder, offlined</text>

      <line x1="400" y1="84" x2="440" y2="84" className="stroke-current" markerEnd="url(#arrow)" />
      <text x="530" y="24" textAnchor="middle" className={`${text} font-semibold`}>After</text>
      <rect x="440" y="36" width="180" height="96" rx="8" className={box} strokeWidth="2" />
      <text x="530" y="56" textAnchor="middle" className={text}>RAIDZ1: 3 × 1 TB</text>
      <rect x="456" y="68" width="44" height="44" rx="6" className={box} />
      <rect x="508" y="68" width="44" height="44" rx="6" className={box} />
      <rect x="560" y="68" width="44" height="44" rx="6" className={box} />
      <text x="530" y="150" textAnchor="middle" className={`${text} opacity-70`}>~1.8 TB usable · 29% full</text>

      <rect x="120" y="180" width="400" height="56" rx="8" className={box} />
      <text x="320" y="202" textAnchor="middle" className={text}>Verified before anything was destroyed:</text>
      <text x="320" y="221" textAnchor="middle" className={`${text} opacity-70`}>
        same file count, bytes and name list · 300/300 checksums · 0 errors
      </text>
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="fill-current" />
        </marker>
      </defs>
    </svg>
  );
}

function Monitoring() {
  const layers = [
    { name: "Uptime Kuma", note: "15 service checks / min" },
    { name: "Scrutiny", note: "SMART history, 6 disks" },
    { name: "NAS alerts", note: "pools, tasks, disks" },
  ];
  return (
    <svg viewBox="0 0 640 230" role="img" aria-label="Three monitoring layers reporting to one phone channel" className="h-auto w-full">
      {layers.map((l, i) => {
        const x = 20 + i * 210;
        return (
          <g key={l.name}>
            <rect x={x} y="20" width="180" height="60" rx="8" className={box} />
            <text x={x + 90} y="46" textAnchor="middle" className={`${text} font-semibold`}>{l.name}</text>
            <text x={x + 90} y="64" textAnchor="middle" className={`${text} opacity-70`}>{l.note}</text>
            <line x1={x + 90} y1="80" x2="320" y2="130" className="stroke-current" />
          </g>
        );
      })}
      <rect x="220" y="130" width="200" height="46" rx="8" className={box} strokeWidth="2" />
      <text x="320" y="150" textAnchor="middle" className={`${text} font-semibold`}>One Telegram channel</text>
      <text x="320" y="167" textAnchor="middle" className={`${text} opacity-70`}>alert after 3 failures · recovery message</text>
      <text x="320" y="204" textAnchor="middle" className={`${text} opacity-70`}>
        Monitor UIs on loopback only · no new firewall openings · every path tested
      </text>
    </svg>
  );
}

export function Diagram({ name }: { name: DiagramKey }) {
  if (name === "network-zones") return <NetworkZones />;
  if (name === "storage-rebuild") return <StorageRebuild />;
  return <Monitoring />;
}

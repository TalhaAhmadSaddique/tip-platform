import { useState } from 'react';
import { FileText, Download, Eye, Calendar, Shield, ChevronRight, X, User, Tag, AlertTriangle, CheckCircle, ExternalLink } from 'lucide-react';
import Topbar from '../../layouts/Topbar';
import SeverityBadge from '../../components/SeverityBadge';

const REPORTS = [
  {
    id: 'rpt-001',
    title: 'APT28 Threat Intelligence Report — May 2026',
    type: 'Threat Actor Profile',
    severity: 'Critical',
    date: '2026-05-28',
    pages: 24,
    author: 'TIP Analyst',
    summary: 'Comprehensive profile of APT28 (Fancy Bear) including recent campaign analysis, TTP evolution, IOC list, and recommended mitigations for NATO-aligned organizations.',
    tags: ['APT28', 'Russia', 'Espionage', 'NATO'],
    format: 'PDF',
    tlp: 'TLP:RED',
    content: {
      executiveSummary: 'APT28, also known as Fancy Bear, is a Russian nation-state threat actor attributed to GRU Unit 26165. This report covers their latest campaign activity in May 2026, including new TTPs observed targeting NATO defense contractors and government ministries across Eastern Europe.',
      sections: [
        {
          title: '1. Threat Actor Overview',
          body: 'APT28 has been active since at least 2008 and continues to be one of the most prolific and sophisticated threat actors globally. In May 2026, the group escalated operations in response to geopolitical tensions, with a 34% increase in phishing campaign volume versus April 2026.',
        },
        {
          title: '2. Recent Campaign: Operation Iron Tempest',
          body: 'A new campaign dubbed "Operation Iron Tempest" was identified targeting NATO member defense ministries. The initial vector was highly targeted spear-phishing emails impersonating official NATO communications, delivering a new variant of X-Agent malware (v4.2) with enhanced anti-analysis capabilities.',
        },
        {
          title: '3. TTPs Observed (MITRE ATT&CK)',
          body: 'T1566.001 — Spear Phishing Link (Initial Access)\nT1059.001 — PowerShell (Execution)\nT1078 — Valid Accounts (Persistence)\nT1027 — Obfuscated Files (Defense Evasion)\nT1003.001 — LSASS Memory Dump (Credential Access)\nT1021.001 — RDP (Lateral Movement)\nT1041 — Exfil over C2 (Exfiltration)',
        },
        {
          title: '4. Indicators of Compromise',
          body: 'C2 IPs: 185.220.101.45, 91.219.236.179, 194.165.16.11\nMalicious Domains: apt28-c2-panel.xyz, windowsupdate-kb44123.com\nFile Hash (X-Agent v4.2): a3f8b2c1d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1',
        },
        {
          title: '5. Recommended Mitigations',
          body: '• Implement email filtering with DMARC/DKIM/SPF enforcement\n• Enable MFA on all privileged accounts and VPN gateways\n• Block identified C2 IPs and domains at perimeter firewall\n• Deploy EDR solutions with PowerShell script block logging\n• Conduct phishing awareness training focused on NATO-themed lures\n• Monitor LSASS access via Sysmon Event ID 10',
        },
      ],
    },
  },
  {
    id: 'rpt-002',
    title: 'Critical CVE Advisory — CVE-2026-5678 Windows Kernel LPE',
    type: 'Vulnerability Advisory',
    severity: 'Critical',
    date: '2026-05-21',
    pages: 8,
    author: 'TIP Analyst',
    summary: 'Zero-day privilege escalation vulnerability in Windows kernel actively being exploited. Includes technical analysis, PoC description, affected versions, and emergency mitigations.',
    tags: ['Zero-Day', 'Windows', 'LPE', 'CVE'],
    format: 'PDF',
    tlp: 'TLP:AMBER',
    content: {
      executiveSummary: 'CVE-2026-5678 is a critical zero-day Local Privilege Escalation (LPE) vulnerability in the Windows kernel affecting all Windows 10 and Windows 11 versions. Active exploitation has been confirmed in multiple APT campaigns. No official patch is available as of this report date.',
      sections: [
        {
          title: '1. Vulnerability Details',
          body: 'CVSS Score: 9.1 (Critical)\nCWE: CWE-269 (Improper Privilege Management)\nAffected: Windows 10 (all builds), Windows 11 (all builds), Windows Server 2019/2022\nExploit Type: Local Privilege Escalation → SYSTEM\nAuthentication Required: Low (local user account)',
        },
        {
          title: '2. Technical Analysis',
          body: 'The vulnerability exists in the Windows kernel\'s win32kfull.sys driver due to an improper access control check in the NtUserSetWindowsHookEx() function. An attacker with a standard local user account can craft a malicious callback to trigger a race condition, ultimately overwriting a kernel pointer and gaining SYSTEM-level code execution.',
        },
        {
          title: '3. Exploitation in the Wild',
          body: 'Active exploitation confirmed by APT41 and Sandworm. Exploit kit integration observed on criminal marketplaces ($85,000 USD asking price on dark web). Post-exploitation typically involves credential dumping via LSASS and lateral movement using Pass-the-Hash.',
        },
        {
          title: '4. Emergency Mitigations',
          body: '• Apply Microsoft workaround: disable win32kfull.sys callbacks (may break some UI features)\n• Enable Credential Guard to protect LSASS\n• Monitor for Sysmon Event ID 10 (process access to lsass.exe)\n• Restrict local user privileges using Least Privilege principle\n• Enable Windows Defender Attack Surface Reduction rules',
        },
        {
          title: '5. Patch Status',
          body: 'No official Microsoft patch available as of 2026-05-21. Microsoft has acknowledged the vulnerability (MSRC tracking). Emergency patch expected in June 2026 Patch Tuesday cycle. Monitor Microsoft Security Response Center for updates.',
        },
      ],
    },
  },
  {
    id: 'rpt-003',
    title: 'Dark Web Monitoring Report — May 2026',
    type: 'Dark Web Intelligence',
    severity: 'High',
    date: '2026-05-27',
    pages: 15,
    author: 'TIP Analyst',
    summary: 'Monthly dark web monitoring summary covering data leaks, credential dumps, ransomware blog posts, and marketplace activity relevant to monitored organizations.',
    tags: ['DarkWeb', 'Leaks', 'Credentials', 'Monthly'],
    format: 'PDF',
    tlp: 'TLP:AMBER',
    content: {
      executiveSummary: 'This monthly dark web monitoring report covers high-priority findings from May 2026 across BreachForums, XSS.is, Telegram threat channels, ransomware leak sites, and dark marketplaces. 8 significant events were identified this month, including 2 critical data leaks affecting regional government and financial sectors.',
      sections: [
        {
          title: '1. Executive Findings Summary',
          body: 'Total alerts this month: 8\n• 2 Critical (Data Leaks — Government + Banking)\n• 3 High (Malware sales, Ransomware blog, Zero-Day listing)\n• 2 Medium (Credential dumps, DDoS service)\n• 1 Low (Forum discussions)\n\nMost significant: Pakistani Government DB leak (2.3M records) and Pakistani bank SWIFT access listing.',
        },
        {
          title: '2. Critical Alert: Government Database Leak',
          body: 'Source: BreachForums | Date: 2026-05-28\nA threat actor posted 2.3 million records from a Pakistani government ministry. Sample analysis confirmed authenticity. Data includes CNIC numbers, employee emails, phone numbers, and physical addresses. Immediate notification sent to affected ministry.',
        },
        {
          title: '3. Critical Alert: Banking Sector IAB Listing',
          body: 'Source: XSS.is | Date: 2026-05-21\nKnown Initial Access Broker "acc3ss_br0k3r_pk" listed domain admin + SWIFT terminal access to an unnamed Pakistani commercial bank for $22,000 USD. This represents a severe financial sector risk. Listing remains active.',
        },
        {
          title: '4. Ransomware Activity',
          body: 'LockBit 4.0 published 48GB of data from SteelCorp Manufacturing after failed ransom negotiations. ALPHV/BlackCat claimed 2 new healthcare victims this month. Cl0p confirmed targeting of MOVEit Transfer installations globally.',
        },
        {
          title: '5. Recommendations',
          body: '• Immediately audit government ministry employee credentials against leaked dataset\n• Engage affected bank for emergency incident response on IAB listing\n• Patch MOVEit Transfer installations (CVE-2026-2891)\n• Increase monitoring frequency on BreachForums and XSS.is for follow-up posts\n• Consider dark web takedown request for government data listing',
        },
      ],
    },
  },
  {
    id: 'rpt-004',
    title: 'Threat Forecast Q2 2026 — Sector Risk Assessment',
    type: 'Threat Forecast',
    severity: 'High',
    date: '2026-05-25',
    pages: 32,
    author: 'TIP Analyst',
    summary: 'Quarterly threat forecast covering predicted attack campaigns, sector risk scores, emerging threat actor activity, and geopolitical threat drivers for Q2 2026.',
    tags: ['Forecast', 'Q2 2026', 'Sector Risk', 'Predictions'],
    format: 'PDF',
    tlp: 'TLP:WHITE',
    content: {
      executiveSummary: 'The Q2 2026 threat forecast indicates an elevated risk environment driven by geopolitical tensions, financially motivated cybercrime growth, and the proliferation of AI-assisted attack tooling. Defense, Government, and Finance sectors face the highest risk scores this quarter.',
      sections: [
        {
          title: '1. Geopolitical Threat Drivers',
          body: 'Ongoing Russia-NATO tensions continue to drive APT28 and Sandworm operations against government and critical infrastructure targets. North Korea\'s intensified cryptocurrency theft program (Lazarus Group) reflects ongoing sanctions pressure. Iran-linked actors escalating operations against Middle East policy institutions.',
        },
        {
          title: '2. Top Predicted Campaigns (Q2 2026)',
          body: '1. APT28 → NATO Defense Organizations (92% probability, Next 30 Days)\n2. Lazarus Group → Cryptocurrency Exchanges (95% probability, Next 14 Days)\n3. Sandworm → National Power Grid / ICS (88% probability, Next 60 Days)\n4. APT41 → Technology Supply Chains (79% probability, Next 45 Days)\n5. Charming Kitten → Policy Think Tanks (84% probability, Next 21 Days)',
        },
        {
          title: '3. Sector Risk Scores',
          body: 'Defense: 96% | Government: 94% | Finance: 91% | Technology: 88% | Energy: 90% | Healthcare: 85% | Telecom: 79% | Education: 65%\n\nDefense sector elevated due to active APT28/Sandworm campaigns. Finance sector elevated due to Lazarus Group cryptocurrency focus.',
        },
        {
          title: '4. Emerging Threats',
          body: '• AI-generated spear phishing showing 3x higher click rates in simulations\n• Ransomware-as-a-Service affiliate programs lowering barrier to entry\n• Supply chain attacks up 41% YoY\n• OT/ICS targeting increasing — energy and manufacturing sectors\n• Mobile device targeting growing via zero-click exploits',
        },
        {
          title: '5. Strategic Recommendations',
          body: '• Prioritize patch management for internet-facing systems (VPN, Mail, Web)\n• Deploy Zero Trust Network Access architecture\n• Conduct ICS/OT security assessments for energy sector clients\n• Implement AI-assisted phishing detection tools\n• Establish threat intelligence sharing with sector peers',
        },
      ],
    },
  },
  {
    id: 'rpt-005',
    title: 'IOC Enrichment Bulk Report — May 2026',
    type: 'IOC Report',
    severity: 'Medium',
    date: '2026-05-26',
    pages: 11,
    author: 'TIP Analyst',
    summary: 'Bulk IOC enrichment report for 18 new indicators added this month, including geolocation, ASN data, VirusTotal detections, and associated threat actor mappings.',
    tags: ['IOC', 'Enrichment', 'VirusTotal', 'Monthly'],
    format: 'JSON + PDF',
    tlp: 'TLP:GREEN',
    content: {
      executiveSummary: 'This report documents the enrichment analysis for 18 new IOCs added to the TIP database during May 2026. Enrichment sources include VirusTotal, Shodan, AbuseIPDB, MISP, and OpenCTI. All indicators have been cross-referenced with known threat actor infrastructure.',
      sections: [
        {
          title: '1. IOC Summary Statistics',
          body: 'Total new IOCs: 18\n• IP Addresses: 6 (3 Critical C2, 2 High scanners, 1 Medium)\n• Domains: 5 (3 Phishing, 1 C2, 1 Scam)\n• File Hashes: 4 (1 Ransomware, 1 Trojan, 1 Spyware, 1 Dropper)\n• URLs: 3 (2 Malware download, 1 Phishing page)\n\nAverage confidence score: 89.2% | Average VirusTotal detections: 34/71',
        },
        {
          title: '2. High Priority IOCs',
          body: 'CRITICAL — 185.220.101.45 (Russia/AS44477): Confirmed APT28 C2 server. 12 community reports. Hosting X-Agent C2 infrastructure since April 10, 2026.\n\nCRITICAL — secure-update-microsoft.com: Active O365 phishing domain. 23 reports. 98% confidence. Registered via Namecheap, IP resolves to 91.219.236.179.\n\nCRITICAL — a3f8b2c1...f0a1 (SHA256): LockBit ransomware payload. 31 VT detections. Delivered via invoice_urgent.exe dropper.',
        },
        {
          title: '3. Threat Actor Associations',
          body: 'APT28 attributed IOCs: 4 (IPs + domains)\nLazarus Group attributed IOCs: 2 (domains + URL)\nAPT41 attributed IOCs: 1 (hash)\nLockBit 4.0: 1 (hash)\nUnattributed: 10\n\nAll attributed IOCs have been linked to threat actor profiles in the TIP database.',
        },
        {
          title: '4. Feed Source Distribution',
          body: 'MISP: 6 IOCs | VirusTotal: 5 IOCs | OpenCTI: 4 IOCs | AbuseIPDB: 2 IOCs | Shodan: 1 IOC\n\nAll IOCs have been validated against minimum 2 independent sources before inclusion in the database.',
        },
        {
          title: '5. Recommended Actions',
          body: '• Block all Critical-severity IPs at perimeter firewall immediately\n• Submit phishing domains to Google Safe Browsing and Microsoft MSTIC\n• Share Critical IOCs with sector ISAC partners\n• Update SIEM detection rules with new C2 infrastructure indicators\n• Schedule 30-day review for Medium confidence IOCs',
        },
      ],
    },
  },
  {
    id: 'rpt-006',
    title: 'Lazarus Group — Cryptocurrency Sector Targeting Analysis',
    type: 'Threat Actor Profile',
    severity: 'Critical',
    date: '2026-05-20',
    pages: 19,
    author: 'TIP Analyst',
    summary: 'Deep-dive analysis of Lazarus Group\'s evolving tactics against cryptocurrency exchanges, DeFi platforms, and blockchain companies, with specific focus on Operation AppleJeus variants.',
    tags: ['Lazarus', 'Cryptocurrency', 'North Korea', 'Finance'],
    format: 'PDF',
    tlp: 'TLP:RED',
    content: {
      executiveSummary: 'Lazarus Group continues to be the most prolific financially-motivated nation-state threat actor targeting the cryptocurrency ecosystem. This report analyzes their evolving Operation AppleJeus campaign variants, new social engineering techniques targeting DeFi developers, and predicted upcoming targets in Q2 2026.',
      sections: [
        {
          title: '1. Campaign Overview: Operation AppleJeus 2026',
          body: 'The latest AppleJeus variant (v7) deploys trojanized cryptocurrency trading applications targeting Windows and macOS users. The group now creates elaborate fake companies (including websites, LinkedIn profiles, and GitHub repos) to distribute malware-laden trading apps. Three new fake crypto companies identified in May 2026.',
        },
        {
          title: '2. New Social Engineering Tactics',
          body: '• "Fake Job Offer" scheme: Targeting blockchain developers on LinkedIn with high-salary offers requiring candidates to run "technical tests" (malware)\n• Fake DeFi investment platforms: Cloning legitimate DEX UIs with malicious smart contract interactions\n• Supply chain: Compromising open-source npm packages used by crypto wallet developers\n• Telegram group infiltration: Impersonating community moderators to distribute phishing links',
        },
        {
          title: '3. Technical Analysis — AppleJeus v7',
          body: 'Stage 1: Trojanized installer (signed with stolen certificate)\nStage 2: BLINDINGCAN downloader (encrypted C2 comms over HTTPS)\nStage 3: HOPLIGHT backdoor (persistent, keylogger + screen capture)\nStage 4: Cryptocurrency wallet scraper targeting 47 wallet applications\n\nC2: Rotates through bulletproof hosting in Russia and Eastern Europe every 72 hours.',
        },
        {
          title: '4. Financial Impact Assessment',
          body: 'Lazarus Group cryptocurrency theft total (2009-2026): estimated $3.2 billion USD\nMay 2026 confirmed theft: $145M from unnamed Asian exchange\nCurrent targets (high confidence): CryptoVault Exchange, 2 unnamed DeFi protocols\n\nStolen funds are laundered through: Tornado Cash successors, chain-hopping, and OTC brokers in Southeast Asia.',
        },
        {
          title: '5. Defensive Recommendations',
          body: '• Cryptocurrency exchanges: Implement hardware security modules (HSMs) for cold wallet keys\n• Developers: Audit all third-party npm packages; use lockfiles and integrity hashes\n• HR/Recruiting: Verify identities of candidates for blockchain developer roles\n• Deploy runtime application self-protection (RASP) on trading platforms\n• Monitor for AppleJeus IOCs: BLINDINGCAN/HOPLIGHT hashes, C2 domains',
        },
      ],
    },
  },
];

const typeColors: Record<string, string> = {
  'Threat Actor Profile': 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  'Vulnerability Advisory': 'text-red-400 bg-red-500/10 border-red-500/20',
  'Dark Web Intelligence': 'text-slate-400 bg-slate-500/10 border-slate-500/20',
  'Threat Forecast': 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  'IOC Report': 'text-orange-400 bg-orange-500/10 border-orange-500/20',
};

const tlpColors: Record<string, string> = {
  'TLP:RED': 'bg-red-600 text-white',
  'TLP:AMBER': 'bg-amber-500 text-black',
  'TLP:GREEN': 'bg-green-600 text-white',
  'TLP:WHITE': 'bg-white text-black',
};

type Report = typeof REPORTS[0];

function ReportModal({ report, onClose }: { report: Report; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-[#0a0e1a] border border-[#1e2a40] rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-start justify-between p-5 border-b border-[#1e2a40]">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className="p-2.5 rounded-lg bg-[#1e2a40] border border-[#2a3a55] shrink-0 mt-0.5">
              <FileText className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${typeColors[report.type] ?? ''}`}>
                  {report.type}
                </span>
                <SeverityBadge level={report.severity} size="sm" />
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${tlpColors[report.tlp] ?? 'bg-slate-600 text-white'}`}>
                  {report.tlp}
                </span>
              </div>
              <h2 className="text-white font-bold text-base leading-snug">{report.title}</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[#1e2a40] text-slate-500 hover:text-white transition-colors ml-3 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Meta Row */}
          <div className="flex flex-wrap gap-4 text-xs text-slate-500 p-3 rounded-lg bg-[#0d1426] border border-[#1e2a40]">
            <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-cyan-400" />{report.author}</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-cyan-400" />Published: {report.date}</span>
            <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-cyan-400" />{report.pages} pages</span>
            <span className="flex items-center gap-1.5"><Tag className="w-3.5 h-3.5 text-cyan-400" />{report.format}</span>
          </div>

          {/* Executive Summary */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-yellow-400" />
              <h3 className="text-white font-semibold text-sm">Executive Summary</h3>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed bg-[#0d1426] border border-[#1e2a40] rounded-lg p-4">
              {report.content.executiveSummary}
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-4">
            {report.content.sections.map((section, i) => (
              <div key={i} className="border border-[#1e2a40] rounded-lg overflow-hidden">
                <div className="bg-[#111827] px-4 py-2.5 border-b border-[#1e2a40]">
                  <h4 className="text-cyan-400 font-semibold text-sm">{section.title}</h4>
                </div>
                <div className="p-4">
                  <p className="text-slate-300 text-xs leading-relaxed whitespace-pre-line">{section.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div>
            <p className="text-slate-500 text-xs mb-2">Tags:</p>
            <div className="flex flex-wrap gap-1.5">
              {report.tags.map((tag) => (
                <span key={tag} className="text-xs px-2 py-1 rounded-full bg-[#1e2a40] text-slate-400 border border-[#2a3a55]">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between p-4 border-t border-[#1e2a40] bg-[#0d1426]">
          <p className="text-slate-600 text-xs flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-green-500" />
            Report generated by TIP v1.0.0 — {report.date}
          </p>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 btn-ghost text-xs">
              <ExternalLink className="w-3.5 h-3.5" /> Share
            </button>
            <button className="flex items-center gap-2 btn-primary text-xs">
              <Download className="w-3.5 h-3.5" /> Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Reports() {
  const [viewingReport, setViewingReport] = useState<Report | null>(null);

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="Reports" subtitle={`${REPORTS.length} intelligence reports available`} />

      {/* Report Viewer Modal */}
      {viewingReport && (
        <ReportModal report={viewingReport} onClose={() => setViewingReport(null)} />
      )}

      <div className="flex-1 p-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total Reports', value: REPORTS.length, color: 'text-cyan-400' },
            { label: 'This Month', value: 6, color: 'text-green-400' },
            { label: 'Critical', value: REPORTS.filter((r) => r.severity === 'Critical').length, color: 'text-red-400' },
            { label: 'Total Pages', value: REPORTS.reduce((s, r) => s + r.pages, 0), color: 'text-purple-400' },
          ].map((s) => (
            <div key={s.label} className="card text-center">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-slate-400 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {REPORTS.map((report) => (
            <div key={report.id} className="card hover:border-slate-600 transition-all group">
              {/* Header */}
              <div className="flex items-start gap-3 mb-3">
                <div className="p-2.5 rounded-lg bg-[#1e2a40] border border-[#2a3a55] shrink-0">
                  <FileText className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${typeColors[report.type] ?? 'text-slate-400 bg-[#1e2a40] border-[#2a3a55]'}`}>
                      {report.type}
                    </span>
                    <SeverityBadge level={report.severity} size="sm" />
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${tlpColors[report.tlp] ?? 'bg-slate-600 text-white'}`}>
                      {report.tlp}
                    </span>
                  </div>
                  <h3 className="text-white font-semibold text-sm leading-snug group-hover:text-cyan-400 transition-colors">
                    {report.title}
                  </h3>
                </div>
              </div>

              {/* Summary */}
              <p className="text-slate-400 text-xs leading-relaxed mb-3 line-clamp-2">{report.summary}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-3">
                {report.tags.map((tag) => (
                  <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-[#1e2a40] text-slate-500 border border-[#2a3a55]">{tag}</span>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-[#1e2a40]">
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{report.date}</span>
                  <span className="flex items-center gap-1"><Shield className="w-3 h-3" />{report.pages} pages</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#1e2a40] text-slate-500">{report.format}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewingReport(report)}
                    className="p-1.5 rounded-lg hover:bg-cyan-500/10 text-slate-500 hover:text-cyan-400 transition-colors"
                    title="View Report"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  <button
                    className="p-1.5 rounded-lg hover:bg-[#1e2a40] text-slate-500 hover:text-green-400 transition-colors"
                    title="Download"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setViewingReport(report)}
                    className="p-1.5 rounded-lg hover:bg-[#1e2a40] text-slate-500 hover:text-white transition-colors"
                    title="Open"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

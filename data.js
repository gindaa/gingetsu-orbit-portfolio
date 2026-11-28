export const projectsData = {
  alpha: {
    title: "OrionOrbit",
    subtitle: "Multi-Tenant F&B ERP, Offline-First POS & Kitchen Display System",
    description: "<strong>Business Impact:</strong> Built to eliminate the three biggest profit killers in multi-outlet F&B operations: lost sales during internet outages, cashier revenue leakage, and disconnected spreadsheets between the kitchen, finance, and HR.<br><br><strong>How It Grows the Business:</strong><ul style='margin-top: 0.8rem; margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.5rem;'><li><strong>100% Offline Cashier Continuity:</strong> Powered by a local-first sync engine (PouchDB Offline Outbox + PostgreSQL 16 + SSE), cashiers keep taking orders and printing receipts even when store Wi-Fi drops—syncing automatically the second connectivity returns.</li><li><strong>Real-Time Kitchen & Sub-Vendor Routing:</strong> Orders route instantaneously to the Kitchen Display System (KDS) and automatically split revenue across multi-tenant food court vendors without manual reconciliation.</li><li><strong>Unified Financial Ledger & HR Payroll:</strong> Tracks drawer deposits, operational expenses, staff shift attendance, cash advances, and automated payroll in one central command center.</li></ul>",
    role: "Founder & Principal Architect",
    year: "2025",
    categories: ["erp", "fnb"],
    tags: ["Custom ERP", "Offline-First POS", "F&B Growth"],
    techStack: ["React", "TypeScript", "Go (Gin)", "PostgreSQL 16", "PouchDB Outbox", "SSE Stream", "ESC/POS Thermal"],
    architectureMermaid: `
      graph LR
        classDef default fill:transparent,stroke:transparent;
        
        subgraph Client [Client Edge & Offline Outbox]
          SPA["<div style='text-align:center; min-width: 140px;'><img src='https://cdn.jsdelivr.net/npm/simple-icons@13/icons/react.svg' alt='' class='tech-icon' /><div class='node-title'>POS, KDS &amp; ERP UI</div><div class='node-sub'>React + TypeScript PWA</div></div>"]
          Outbox["<div style='text-align:center; min-width: 140px;'><img src='https://cdn.jsdelivr.net/npm/simple-icons@13/icons/javascript.svg' alt='' class='tech-icon' /><div class='node-title'>PouchDB + Outbox</div><div class='node-sub'>Idempotency-Key Queue</div></div>"]
        end

        subgraph Core [Go Core & Realtime Sync]
          Gateway["<div style='text-align:center; min-width: 140px;'><img src='https://cdn.jsdelivr.net/npm/simple-icons@13/icons/go.svg' alt='' class='tech-icon' /><div class='node-title'>Go / Gin Engine</div><div class='node-sub'>SSE Ring Buffer + EOD 04:00</div></div>"]
        end

        subgraph Data [Vault & Hardware]
          PG["<div style='text-align:center; min-width: 140px;'><img src='https://cdn.jsdelivr.net/npm/simple-icons@13/icons/postgresql.svg' alt='' class='tech-icon' /><div class='node-title'>PostgreSQL 16</div><div class='node-sub'>ACID Ledger &amp; Stock Vault</div></div>"]
          HW["<div style='text-align:center; min-width: 140px;'><img src='https://cdn.jsdelivr.net/npm/simple-icons@13/icons/linux.svg' alt='' class='tech-icon' /><div class='node-title'>Station Printers &amp; QRIS</div><div class='node-sub'>ESC/POS TCP / RawBT</div></div>"]
        end

        SPA <-->|<2ms Cache| Outbox
        Outbox -->|REST + Retry| Gateway
        Gateway -->|SSE Last-Event-ID| SPA
        Gateway <-->|pgxpool ACID| PG
        Gateway -->|Ticket Print| HW
    `,
    liveLink: "#",
    accentGradient: "linear-gradient(135deg, #0284c7, #0c4a6e)",
    image: "/orion_logo.png",
    invertLogo: false,
    showcaseOrder: [5, 6, 0, 1, 2, 3, 4],
    featureHighlights: [
      { metric: "AUTO HPP ENGINE", title: "Recipe-Linked COGS & Margins", detail: "Restock price updates automatically recalculate linked menu HPP, modifier costs, and Healthy/Warning margin tiers." },
      { metric: "WAC & OPNAME", title: "Multi-Station Stock & Auto-Merge", detail: "Atomic recipe deduction on paid orders, partial-refund stock return, WAC recalculation, and per-station opname." },
      { metric: "38-PROVINCE AUDIT", title: "BI PIHPS & Bapanas Benchmarks", detail: "Flags ingredient price spikes and overpayments against official Indonesian regional commodity benchmarks." },
      { metric: "100% OFFLINE POS", title: "PouchDB Outbox, SSE & ESC/POS", detail: "UUID-idempotent offline queue, 200-event SSE replay, and unified Bar/Kitchen thermal ticket routing." }
    ],
    featureShowcase: {
      defaultTab: "hpp",
      modules: [
        {
          id: "hpp",
          tabLabel: "HPP & Pricing",
          eyebrow: "MODULE 01 // MENU ENGINEERING & COGS",
          title: "Automated Recipe HPP & Per-Pack Costing Engine",
          painSolved: "Eliminates stale spreadsheet food costing—whenever an ingredient restock price changes, every linked dish, drink, and modifier recalculates its profit margin instantly.",
          capabilities: [
            { label: "Live HPP Health Tiers", detail: "Classifies every menu item automatically: Healthy (<=35% food cost), Moderate (35–45%), Warning (>45%), or Loss." },
            { label: "Per-Pack & Renteng Converter", detail: "Buy in bulk packs (e.g. 1 pack = 25 pcs or 2 renteng = 20 sachet) and auto-derive per-gram/ml/pcs recipe cost." },
            { label: "Modifier & Add-On Costing", detail: "Tracks ingredient deductions and HPP on toppings, extra espresso shots, and themed combo bundles." },
            { label: "Per-Station Target Margins", detail: "Enforces custom HPP targets per kitchen station (Bar, Dapur, Sarapan) and flags margin erosion." }
          ],
          widgetType: "hpp-calculator",
          screenshotIndex: 0
        },
        {
          id: "stock",
          tabLabel: "Stock & Opname",
          eyebrow: "MODULE 02 // INVENTORY & WAC ENGINE",
          title: "Atomic Stock Deduction, Auto-Merge & Station Opname",
          painSolved: "Prevents silent kitchen shrinkage and duplicate ingredient clutter across sub-kitchens with ACID recipe deduction and weighted average costing.",
          capabilities: [
            { label: "Atomic Order Deduction", detail: "Subtracts exact recipe grams/ml inside PostgreSQL transactions on payment—and restores stock on partial refunds." },
            { label: "1-Click Duplicate Auto-Merge", detail: "Detects duplicate ingredients across stations, merges station tags, sums stock, recalculates WAC, and re-links recipes." },
            { label: "Per-Station Stock Opname", detail: "Kitchen staff audit physical stock, spoilage, and daily usage filtered strictly to their assigned sub-kitchen." },
            { label: "POS Low-Stock Warnings", detail: "Cashiers see real-time low-ingredient indicators right inside the POS catalog before accepting an order." }
          ],
          widgetType: "stock-wac",
          screenshotIndex: 1
        },
        {
          id: "audit",
          tabLabel: "38-Province Audit",
          eyebrow: "MODULE 03 // MARKET BENCHMARK & SHRINKAGE",
          title: "Regional Commodity Benchmark & Stock Variance Audit",
          painSolved: "Stops silent supplier overcharging and untracked kitchen waste by comparing every invoice against official Indonesian government food price indexes.",
          capabilities: [
            { label: "38-Province Official Baselines", detail: "Built-in multipliers for BI PIHPS, Bapanas HAP/HET (Zona 1–3), Kemendag SP2KP, and AEKI Horeca prices." },
            { label: "Live Expense Price-Spike Alerts", detail: "Warns managers the moment an entered purchase exceeds WAC or regional ceiling prices—with Bapanas Open Data import." },
            { label: "4-Way Shrinkage Breakdown", detail: "Separates Recipe Out vs Manual Usage vs Spoilage/Waste vs Opname Loss to pinpoint exact margin leaks." },
            { label: "Menu Impact Diagnostics", detail: "Traces which menu items suffer margin compression when a specific raw ingredient spikes in price." }
          ],
          widgetType: "regional-audit",
          screenshotIndex: 2
        },
        {
          id: "pos-kds",
          tabLabel: "POS, KDS & Print",
          eyebrow: "MODULE 04 // ZERO-DOWNTIME EDGE & HARDWARE",
          title: "Offline Outbox, SSE Ring Buffer & Unified ESC/POS Routing",
          painSolved: "Keeps high-volume outlets selling and printing kitchen tickets smoothly even when store Wi-Fi flickers or tablets wake from sleep.",
          capabilities: [
            { label: "UUID-Idempotent Outbox", detail: "Offline mutations queue locally in IndexedDB/PouchDB and flush once online with zero duplicate orders." },
            { label: "200-Event SSE Replay", detail: "Go ring-buffer streams live KDS states and replays missed events via Last-Event-ID + 45s dead-socket watchdog." },
            { label: "Unified Station Thermal Tickets", detail: "Combines multi-item orders per printer, checks real USB/BT power state, and separates TAGIHAN vs LUNAS receipts." },
            { label: "KDS All-Day Batch & Floor Map", detail: "Shows total pending item batches across tickets, 3/4 kitchen readiness dots, and 1-tap modifiers (Less Ice, Pedas)." }
          ],
          widgetType: "offline-kds",
          screenshotIndex: 3
        },
        {
          id: "finance-hr",
          tabLabel: "Finance & HR",
          eyebrow: "MODULE 05 // SHIFT GOVERNANCE & PAYROLL",
          title: "Shift Reconciliation, 50% Cashbon Cap & OPEX Firewall",
          painSolved: "Protects drawer cash accuracy and owner P&L integrity by enforcing employee advance caps and isolating non-cafe owner payouts.",
          capabilities: [
            { label: "Cashbon 50% Salary Cap", detail: "Displays base salary, active unpaid advances, and remaining limit live—blocking advances above 50% with 'Who & When' logs." },
            { label: "External Expense Firewall", detail: "Deducts owner/non-cafe register payouts from Expected Shift Cash while excluding them from Cafe OPEX and Net Profit." },
            { label: "04:00 WIB EOD & Office Bills", detail: "Reconciles Cash, QRIS, Transfer, EDC, and Split tenders per shift while rolling unpaid tables safely into Office Bills." },
            { label: "Tax & Multi-Tenant Split Engine", detail: "Supports Exclusive (+10%) or Inclusive (Nett) tax, service charges, tenant exemptions, and 1-click Excel payroll workbooks." }
          ],
          widgetType: "cashbon-firewall",
          screenshotIndex: 4
        }
      ]
    },
    screenshots: [
      {
        src: "/screenshots/orionorbit/hpp-menu.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "orionorbit.app/menu",
        badge: "AUTO HPP & MENU ENGINEERING",
        title: "Recipe-Linked HPP Costing & Margin Health Alerts",
        caption: "Automatically computes food cost and gross margin % per dish from live ingredient WAC, flagging items exceeding the 35% food-cost target."
      },
      {
        src: "/screenshots/orionorbit/stock-inventory.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "orionorbit.app/inventory",
        badge: "STOCK MANAGEMENT & WAC",
        title: "Multi-Station Inventory, Low-Stock Alerts & 1-Click Auto-Merge",
        caption: "Tracks asset valuation, per-pack unit costs, recipe portion yields, duplicate ingredient merge detection, and Bulk Stock Opname."
      },
      {
        src: "/screenshots/orionorbit/price-audit.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "orionorbit.app/stock-audit",
        badge: "38-PROVINCE PRICE AUDIT",
        title: "Regional BI PIHPS / Bapanas Benchmark & Shrinkage Audit",
        caption: "Audits supplier purchase prices against official Indonesian provincial baselines, surfacing overpayment Rp, price drift, and physical shrinkage."
      },
      {
        src: "/screenshots/orionorbit/kds-kitchen.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "orionorbit.app/kitchen",
        badge: "LIVE KITCHEN DISPLAY (KDS)",
        title: "Real-Time Station KDS & All-Day Batch Counter",
        caption: "Aggregates pending prep batches across active tickets, filters by sub-kitchen (BAR, DAPUR, SARAPAN), and routes unified thermal slips."
      },
      {
        src: "/screenshots/orionorbit/cashbon-hr.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "orionorbit.app/employee/loans",
        badge: "CASHBON 50% CAP & HR",
        title: "50% Base Salary Advance Cap & 'Who & When' Analytics",
        caption: "Visualizes per-employee cap utilization, blocks over-limit requests, and tracks Cash Drawer vs Bank disbursement sources."
      },
      {
        src: "/screenshots/orionorbit/analytics.webp",
        width: 1024,
        height: 573,
        device: "desktop",
        urlLabel: "orionorbit.app/laporan",
        badge: "LIVE P&L ANALYTICS",
        title: "Real-Time Multi-Tenant Revenue & Margin Intelligence",
        caption: "Monitors gross sales, operational expenses, cash deposits, and 34.0% net profit margins across every tenant with trend & category breakdowns."
      },
      {
        src: "/screenshots/orionorbit/pos.webp",
        width: 1600,
        height: 896,
        device: "desktop",
        urlLabel: "orionorbit.app/kasir",
        badge: "OFFLINE-FIRST POS",
        title: "High-Speed Cashier Terminal & Tenant Filter",
        caption: "Touch-ready catalog grid with instant search, table assignment, tenant selector, and real-time sync status indicator."
      }
    ]
  },
  aegis: {
    title: "Aegis Meridian",
    subtitle: "End-to-End Corporate Law Firm ERP, Matter Tracking & Partner Accounting",
    description: "<strong>Business Impact:</strong> Replaced fragmented spreadsheets and manual billing in a corporate law firm with a single, auditable Practice Management ERP—eliminating billable leakage, automating partner fee-share splits, and ensuring zero missed court deadlines.<br><br><strong>How It Elevates Firm Operations:</strong><ul style='margin-top: 0.8rem; margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.5rem;'><li><strong>End-to-End Matter & Journey Tracking:</strong> Gives Managing Partners real-time visibility into every active legal matter, milestone progression, and stakeholder assignment from client onboarding to case settlement.</li><li><strong>Automated Legal Accounting & Fee Splits:</strong> Tracks case budgets, operational disbursements, and automatically calculates complex internal/external partner fee-share settlements with full audit trails.</li><li><strong>Court & Client Calendar Sync:</strong> Bi-directional Google Calendar synchronization ensures every court hearing, filing deadline, and client briefing is automatically scheduled across the legal team.</li><li><strong>Strict Partner-Level Access Control:</strong> Role-Based Access Control (RBAC) isolates confidential client dossiers and sensitive financial ledgers by partner and associate clearance levels.</li></ul>",
    role: "Founder & Principal Architect",
    year: "2026",
    categories: ["erp"],
    tags: ["LegalTech ERP", "Case & Billing", "B2B Automation"],
    techStack: ["Next.js", "TypeScript", "React 19", "Prisma", "PostgreSQL", "RBAC & JWT"],
    architectureMermaid: `
      graph LR
        classDef default fill:transparent,stroke:transparent;
        
        subgraph Frontend [Client Layer]
          UI["<div style='text-align:center; min-width: 140px;'><img src='https://cdn.jsdelivr.net/npm/simple-icons@13/icons/react.svg' alt='' class='tech-icon' /><div class='node-title'>Partner & Associate Portal</div><div class='node-sub'>Next.js App Router + React 19</div></div>"]
        end

        subgraph Backend [Logic & Security]
          API["<div style='text-align:center; min-width: 140px;'><img src='https://cdn.jsdelivr.net/npm/simple-icons@13/icons/nextdotjs.svg' alt='' class='tech-icon' /><div class='node-title'>Legal & Billing Engine</div><div class='node-sub'>RBAC + Encrypted Auth</div></div>"]
          ORM["<div style='text-align:center; min-width: 140px;'><img src='https://cdn.jsdelivr.net/npm/simple-icons@13/icons/prisma.svg' alt='' class='tech-icon' /><div class='node-title'>Prisma ORM</div><div class='node-sub'>Audited Transactions</div></div>"]
        end

        subgraph Data [Storage Layer]
          DB["<div style='text-align:center; min-width: 140px;'><img src='https://cdn.jsdelivr.net/npm/simple-icons@13/icons/postgresql.svg' alt='' class='tech-icon' /><div class='node-title'>Relational Ledger DB</div><div class='node-sub'>ACID Financial & Case Store</div></div>"]
        end

        UI -->|Encrypted Actions| API
        API -->|Query| ORM
        ORM <-->|Read/Write| DB
    `,
    liveLink: "#",
    accentGradient: "linear-gradient(135deg, #4f46e5, #1e1b4b)",
    image: "/aegis_logo.png",
    invertLogo: false,
    featureHighlights: [
      { metric: "ZERO LEAKAGE", title: "Automated Fee-Share Splits", detail: "Calculates internal partner shares, associate allocations, and external counsel disbursements with full audit trails." },
      { metric: "END-TO-END", title: "Matter & Milestone Tracking", detail: "Tracks every legal case from intake to settlement with PIC ownership, stage timelines, and document vaults." },
      { metric: "RBAC + JWT", title: "Partner-Grade Access Control", detail: "Strict role-based isolation protects confidential client dossiers, audit logs, and sensitive financial ledgers." },
      { metric: "CALENDAR SYNC", title: "Court & Hearing Reminders", detail: "Synchronizes court dates, filing deadlines, and client conferences directly into the firm's daily agenda." }
    ],
    screenshots: [
      {
        src: "/screenshots/aegis/dashboard.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "aegis-erp.internal/",
        badge: "EXECUTIVE OVERVIEW",
        title: "Managing Partner Command Dashboard",
        caption: "Live firm-wide matter status counters paired with today's synchronized court hearings and client conferences."
      },
      {
        src: "/screenshots/aegis/matters.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "aegis-erp.internal/matters",
        badge: "MATTER TRACKER",
        title: "Active Case & Stakeholder Ledger",
        caption: "Filterable legal matter registry with case numbers, PIC attorney assignment, active/finished tabs, and instant search."
      },
      {
        src: "/screenshots/aegis/financials.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "aegis-erp.internal/financials",
        badge: "PARTNER ACCOUNTING",
        title: "Realized Firm Income & Partner Fee-Share Splits",
        caption: "Monthly financial breakdown separating total realized firm revenue from individual partner and associate fee-share payouts."
      }
    ]
  },
  parallaxvault: {
    title: "Parallax Vault",
    subtitle: "Construction, Field Operations & Project Finance ERP with Offline PWA",
    description: "<strong>Business Impact:</strong> Built as an end-to-end civil &amp; general contracting operating system—replacing fragmented site WhatsApp groups, manual RAB spreadsheets, and over-billed contractor termins with strict financial controls, need-to-know field isolation, and offline site reporting.<br><br><strong>How It Powers Operations:</strong><ul style='margin-top: 0.8rem; margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.5rem;'><li><strong>Delta MC Progressive Billing &amp; DP Recoupment:</strong> Calculates incremental Monthly Certificate (MC) billable progress against baseline RAB ceilings, deducts proportional DP recoupment and 5% retention holdback, and blocks over-billing above 100%.</li><li><strong>Fail-Closed Work-Package RBAC &amp; Price Redaction:</strong> Enforces <code>ASSIGNED_ONLY</code> WBS scoping, strips confidential unit-price breakdowns (<code>unitRateBreakdown</code>, RAB/RAPP totals) at API + SSR boundaries, and blocks commercial documents (Kontrak, RAB, Invoice, SPK) from field roles.</li><li><strong>Adaptive Ringkas vs Detail Project Modes:</strong> Switches non-destructively between lightweight personal/renovation tracking (<strong>⚡ Ringkas</strong>) and full construction workflows (<strong>🏗️ Detail</strong> with RAPP 4-Pilar, AHSP, STA segments, Subkon SPK, and heavy fleet HM tracking).</li><li><strong>Offline-First Field PWA (<code>/m</code>) &amp; Cloud Sync:</strong> Persists GPS selfie check-ins and compressed Timemark site photos in IndexedDB v2 with <code>clientRequestId</code> idempotency, S3 object storage, Leaflet GIS, and Gemini AI + Discord alerts.</li></ul>",
    role: "Founder & Principal Architect",
    year: "2026",
    categories: ["erp", "verticals"],
    tags: ["Construction ERP", "Offline Field PWA", "RBAC & Finance"],
    cardBadge: "CONSTRUCTION ERP",
    techStack: ["Next.js 16", "React 19", "TypeScript", "Prisma ORM", "PostgreSQL", "Leaflet GIS", "IndexedDB v2", "Gemini AI", "S3 Storage"],
    architectureMermaid: `
      graph LR
        classDef default fill:transparent,stroke:transparent;

        subgraph Field [Offline Field PWA & GIS]
          PWA["<div style='text-align:center; min-width: 140px;'><img src='https://cdn.jsdelivr.net/npm/simple-icons@13/icons/react.svg' alt='' class='tech-icon' /><div class='node-title'>Field PWA (/m)</div><div class='node-sub'>React 19 + Leaflet + Camera</div></div>"]
          IDB["<div style='text-align:center; min-width: 140px;'><img src='https://cdn.jsdelivr.net/npm/simple-icons@13/icons/javascript.svg' alt='' class='tech-icon' /><div class='node-title'>IndexedDB v2 Outbox</div><div class='node-sub'>25MB Media + clientRequestId</div></div>"]
        end

        subgraph Core [Next.js 16 App Router & RBAC]
          API["<div style='text-align:center; min-width: 140px;'><img src='https://cdn.jsdelivr.net/npm/simple-icons@13/icons/nextdotjs.svg' alt='' class='tech-icon' /><div class='node-title'>Next.js 16 + RBAC</div><div class='node-sub'>Delta MC + Price Redaction</div></div>"]
          ORM["<div style='text-align:center; min-width: 140px;'><img src='https://cdn.jsdelivr.net/npm/simple-icons@13/icons/prisma.svg' alt='' class='tech-icon' /><div class='node-title'>Prisma Ledger</div><div class='node-sub'>FOR UPDATE Row Locks</div></div>"]
        end

        subgraph Data [Vault, Media & AI]
          DB["<div style='text-align:center; min-width: 140px;'><img src='https://cdn.jsdelivr.net/npm/simple-icons@13/icons/postgresql.svg' alt='' class='tech-icon' /><div class='node-title'>PostgreSQL</div><div class='node-sub'>WBS, STA, MC &amp; Audit Logs</div></div>"]
          AI["<div style='text-align:center; min-width: 140px;'><img src='https://cdn.jsdelivr.net/npm/simple-icons@13/icons/googlegemini.svg' alt='' class='tech-icon' /><div class='node-title'>S3 + Gemini AI</div><div class='node-sub'>Presigned Media + Discord Lock</div></div>"]
        end

        PWA <-->|Draft &amp; Queue| IDB
        IDB -->|Idempotent Sync| API
        API -->|Scoped SSR/REST| ORM
        ORM <-->|ACID Tx| DB
        API <-->|302 Proxy / Alerts| AI
    `,
    liveLink: "#",
    accentGradient: "linear-gradient(135deg, #0f172a, #334155)",
    image: "/parallax_vault_logo.png",
    invertLogo: false,
    showcaseOrder: [4, 1, 0, 2, 3],
    featureHighlights: [
      { metric: "DELTA MC BILLING", title: "Progressive Termin & DP Recoupment", detail: "Computes incremental Monthly Certificate payouts against baseline RAB ceilings with 5% retention & <=100% over-billing caps." },
      { metric: "FAIL-CLOSED RBAC", title: "Work-Package Scoping & Redaction", detail: "Restricts field & temp subkon roles to assigned WBS/STA packages while stripping unit pricing and commercial PDFs at SSR/API." },
      { metric: "SIMPLE / DETAIL", title: "Non-Destructive Adaptive Workspace", detail: "Switches seamlessly between lightweight renovation tracking (⚡ Ringkas) and full construction RAB/AHSP & fleet execution (🏗️ Detail)." },
      { metric: "OFFLINE FIELD PWA", title: "IndexedDB v2 Outbox, GPS & HM", detail: "Queues Timemark progress photos, selfie check-ins, and heavy equipment hour-meter logs across zero-signal construction sites." }
    ],
    featureShowcase: {
      subtitle: "Explore the construction ERP, progressive MC billing, need-to-know RBAC scoping, and offline field PWA engines built inside Parallax Vault—interact with the live simulators below.",
      defaultTab: "mc-billing",
      modules: [
        {
          id: "mc-billing",
          tabLabel: "Delta MC Billing",
          eyebrow: "MODULE 01 // PROGRESSIVE TERMIN & DP RECOUPMENT",
          title: "Incremental Monthly Certificate (MC) & Retensi Engine",
          painSolved: "Prevents duplicate contractor billing and unrecouped down-payments by computing net delta progress above prior MC invoices and capping cumulative billing strictly at 100% of contract RAB.",
          capabilities: [
            { label: "Incremental Delta Progress", detail: "Bills strictly (Current Physical % − Prior Billed %), never re-charging work covered in earlier MCs." },
            { label: "Proportional DP Recoupment", detail: "Claws back Down Payment proportionally per MC until DP balance is fully settled." },
            { label: "5% Retention & PPN 11%", detail: "Holds 5% retention until BAST-2 / PHO release and calculates exact Net DPP & PPN tax totals." },
            { label: "100% Ceiling & Over-Billing Guard", detail: "Blocks draft issuance when physical progress regresses below billed % or exceeds contracted WBS ceiling." }
          ],
          widgetType: "pv-mc-billing",
          screenshotIndex: 0
        },
        {
          id: "project-mode",
          tabLabel: "Simple vs Detail",
          eyebrow: "MODULE 02 // ADAPTIVE PROJECT WORKSPACE ENGINE",
          title: "1-Click Switch Between ⚡ Ringkas & 🏗️ Detail Construction",
          painSolved: "Eliminates tab bloat on fast renovation jobs while preserving full RAPP 4-Pilar, STA, Material, Subkon SPK, and heavy equipment workflows for multi-billion infrastructure contracts.",
          capabilities: [
            { label: "Non-Destructive Mode Switching", detail: "Preserves existing WBS, STA sections, invoices, and subkon contracts safely if switched back later." },
            { label: "Calm ⚡ Ringkas Default", detail: "Opens directly to Keuangan & Dana + Checklist progress without forcing RAB/AHSP setup or STA clutter." },
            { label: "Count-Aware Progressive Reveal", detail: "Hidden Detail tabs automatically re-appear whenever real section, fleet, or material data exists." },
            { label: "Synced Web + Mobile /m Views", detail: "Propagates SIMPLE/DETAIL workspace rules cleanly across desktop Hub and Mobile Field PWA." }
          ],
          widgetType: "pv-mode-switcher",
          screenshotIndex: 1
        },
        {
          id: "rbac-scope",
          tabLabel: "RBAC & Redaction",
          eyebrow: "MODULE 03 // NEED-TO-KNOW SECURITY BOUNDARIES",
          title: "Fail-Closed Work-Package Scoping & Commercial Redaction",
          painSolved: "Protects contractor profit margins and client contracts from unauthorized leakage across temporary subcontractors, field foremen, and external stakeholders.",
          capabilities: [
            { label: "ASSIGNED_ONLY WBS & STA Isolation", detail: "Pelaksana & temporary subkon workers see zero unassigned WBS items or stock until explicitly assigned a package." },
            { label: "SSR & API Price Stripping", detail: "Recursively redacts unitRateBreakdown, rabTotal, rabUnitPrice, and contractValue from server props and JSON." },
            { label: "Commercial Document Lock (403)", detail: "Blocks access to KONTRAK, RAB, ADDENDUM, INVOICE, SPK, PENAWARAN, and LAPORAN_KEUANGAN categories." },
            { label: "Auto-Expiring Temp Accounts", detail: "Instant QR/WhatsApp project invite accounts automatically revoke access the moment projects close (SELESAI)." }
          ],
          widgetType: "pv-rbac-scope",
          screenshotIndex: 2
        },
        {
          id: "field-outbox",
          tabLabel: "Offline Field PWA",
          eyebrow: "MODULE 04 // ZERO-SIGNAL SITE TELEMETRY (/m)",
          title: "IndexedDB v2 Outbox, GPS Selfies & Excavator HM Engine",
          painSolved: "Ensures remote earthworks and road-corridor crews never lose compressed progress photos, daily attendance selfies, or heavy machinery HM logs in dead cellular zones.",
          capabilities: [
            { label: "Dual IDB v2 Stores + 25MB Cap", detail: "Dedicated IndexedDB object stores for field reports and GPS selfie check-ins bounded at 25 queued items / 25 MB media." },
            { label: "End-to-End clientRequestId Idempotency", detail: "Prevents duplicate HM odometer advances, fuel deductions, or attendance rows during flaky 2G/3G retries." },
            { label: "Chronological HM & FOR UPDATE Locks", detail: "Validates asset HM baselines and locks inventory/budget rows during concurrent crew syncs." },
            { label: "AUTH_REQUIRED Safe Sync Pause", detail: "Preserves unsynced field evidence safely on 401 session expiry so zero photos or logs are discarded." }
          ],
          widgetType: "pv-field-outbox",
          screenshotIndex: 3
        }
      ]
    },
    screenshots: [
      {
        src: "/screenshots/parallaxvault/mc-billing.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "parallax-vault.internal/proyek/invoices",
        badge: "DELTA MC BILLING",
        title: "Progressive Monthly Certificate (MC) & DP Recoupment",
        caption: "Calculates incremental delta progress (+25% over prior MC-01), deducts proportional DP recoupment and 5% BAST-2 retention holdback."
      },
      {
        src: "/screenshots/parallaxvault/project-hub.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "parallax-vault.internal/proyek",
        badge: "SIMPLE / DETAIL WORKSPACE",
        title: "Portfolio Overview with Adaptive Ringkas & Detail Modes",
        caption: "Filter and run lightweight renovation projects (⚡ Ringkas) alongside full RAB/AHSP road-corridor contracts (🏗️ Detail) in one workspace."
      },
      {
        src: "/screenshots/parallaxvault/rbac-team.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "parallax-vault.internal/proyek/team-rbac",
        badge: "FAIL-CLOSED RBAC",
        title: "Project Team Access Scoping, Divisi Packages & Invite Links",
        caption: "Isolates FULL_PROJECT managers from ASSIGNED_ONLY foremen and auto-expiring subcontractor accounts with WhatsApp/QR invites."
      },
      {
        src: "/screenshots/parallaxvault/field-pwa.webp",
        width: 780,
        height: 1688,
        device: "mobile",
        urlLabel: "parallax-vault.internal/m",
        badge: "OFFLINE FIELD PWA",
        title: "Mobile Field App (/m) with STA Strips & Offline Reporting",
        caption: "Installable PWA for zero-signal construction corridors—capturing WBS physical progress, STA segments, material receipts, and photo logs."
      },
      {
        src: "/screenshots/parallaxvault/dashboard.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "parallax-vault.internal/dashboard",
        badge: "EXECUTIVE COMMAND",
        title: "Multi-Project Finance, Fleet HM & QC Command Center",
        caption: "Unified executive cockpit uniting WBS capital realization, heavy equipment hour-meter service alerts, QC queue, and global treasury."
      }
    ]
  },
  dboss: {
    title: "D'Boss Coffee",
    subtitle: "Automated QRIS Table Ordering & Live POS Sync that Accelerates Table Turnover",
    description: "<strong>Business Impact:</strong> Transformed peak-hour café operations in Subang by allowing guests to scan, order, and pay via QRIS directly from their tables—eliminating counter queues, reducing waiter workload, and routing paid orders straight to the kitchen POS.<br><br><strong>How It Drives Revenue:</strong><ul style='margin-top: 0.8rem; margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.5rem;'><li><strong>Frictionless Scan-to-Pay (QRIS & Midtrans):</strong> Customers browse the live menu and complete payment in seconds from their phone without waiting for staff or physical bill settlement.</li><li><strong>Direct-to-POS Synchronization:</strong> Every digital order and menu price syncs live with the in-store POS database, removing manual cashier re-entry and order mistakes.</li><li><strong>Zero Sold-Out Refunds:</strong> Millisecond stock validation checks live kitchen inventory right before payment so guests never pay for an out-of-stock item.</li></ul>",
    role: "Lead Full-Stack Consultant",
    year: "2026",
    categories: ["fnb"],
    tags: ["QRIS Ordering", "POS Sync", "F&B Revenue"],
    techStack: ["Next.js", "React", "TypeScript", "Midtrans QRIS", "CouchDB"],
    liveLink: "https://dbosscoffee.co.id",
    accentGradient: "linear-gradient(135deg, #d4af37, #8a6327)",
    image: "/dboss_logo_transparent.png",
    invertLogo: true,
    featureHighlights: [
      { metric: "SCAN-TO-PAY", title: "Instant QRIS Table Checkout", detail: "Guests scan at their table, customize orders, and settle via Midtrans QRIS in seconds without waiting at the counter." },
      { metric: "LIVE POS SYNC", title: "Direct Kitchen Routing", detail: "Paid orders sync straight into the in-store CouchDB/POS ledger—eliminating manual cashier re-entry errors." },
      { metric: "0ms OVERSIGHT", title: "Pre-Payment Stock Guard", detail: "Validates live kitchen inventory right before checkout so guests never pay for sold-out menu items." }
    ],
    screenshots: [
      {
        src: "/screenshots/dboss/hero.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "dbosscoffee.co.id",
        badge: "BRAND STOREFRONT",
        title: "High-Conversion Café Storefront & QRIS Entry",
        caption: "Mobile-first hero experience guiding table guests straight into instant QRIS ordering."
      },
      {
        src: "/screenshots/dboss/menu-mobile.webp",
        width: 780,
        height: 1688,
        device: "mobile",
        urlLabel: "dbosscoffee.co.id/menu",
        badge: "MOBILE QRIS MENU",
        title: "One-Handed Table Ordering & Category Pills",
        caption: "Thumb-friendly category navigation and live-priced menu cards built for peak-hour table turnover."
      }
    ]
  },
  tommysinulingga: {
    title: "Tommy Sinulingga Law Firm",
    subtitle: "Bilingual Corporate Legal Portal, 16-Pillar Practice Hub & Multi-City Client Intake Platform",
    description: "<strong>Business Impact:</strong> Engineered an authoritative corporate web platform for a 25-member law firm with offices in Medan and Jakarta—establishing institutional credibility, streamlining corporate retainer and litigation intake, and showcasing verifiable legal credentials and national media coverage.<br><br><strong>Key Capabilities:</strong><ul style='margin-top: 0.8rem; margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.5rem;'><li><strong>Dual-Track 16-Pillar Legal Explorer &amp; ⌘K Search:</strong> Interactive switcher covering 10 Non-Litigation and 6 Litigation practice pillars, paired with instant <code>⌘K</code> command search, ID/EN bilingual toggle, and downloadable Company Profile PDF.</li><li><strong>High-Conversion Multi-City Client Intake:</strong> Guided consultation intake routed directly to WhatsApp and email, interactive Medan HQ &amp; Podomoro City Jakarta office selector with embedded Google Maps, and clear engagement models (Retainer, Ad-Hoc Litigation, Legal Audit).</li><li><strong>Institutional Authority &amp; Media Archive:</strong> Houses verified firm legality records (SK Kemenkumham, NIB, Akta), a filterable 25-member lawyer &amp; professor directory, ISBN book publications, 22 national press/TV archives, plus LegalService JSON-LD SEO and AI-ready <code>llms.txt</code>.</li></ul>",
    role: "Founder & Principal Architect",
    year: "2026",
    categories: ["erp"],
    tags: ["Legal Portal", "Corporate Web", "Bilingual ID/EN"],
    techStack: ["HTML5", "Tailwind CSS", "Vanilla JS", "Design Tokens", "JSON-LD SEO", "llms.txt"],
    liveLink: "https://tommysinulingga.id",
    accentGradient: "linear-gradient(135deg, #c59b27, #191610)",
    image: "/tommysinulingga_logo.png",
    invertLogo: false,
    featureHighlights: [
      { metric: "16 PILLARS", title: "Dual-Track Practice Explorer", detail: "Interactive switcher covering 10 Non-Litigation corporate tracks and 6 Litigation & Special Tribunal pillars." },
      { metric: "⌘K + ID/EN", title: "Instant Search & Bilingual UI", detail: "Global command-palette search across lawyers, services, and media archives with instant Indonesian/English toggle." },
      { metric: "25 PROFESSIONALS", title: "Verified Directory & Legality", detail: "Filterable roster of licensed advocates, academic professors, SK Kemenkumham records, and ISBN publications." },
      { metric: "22 PRESS ARCHIVES", title: "Litigation Proof & SEO/AI", detail: "Documented national press coverage, case outcomes, LegalService JSON-LD schema, and AI-ready llms.txt." }
    ],
    screenshots: [
      {
        src: "/screenshots/tommysinulingga/hero.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "tommysinulingga.id",
        badge: "INSTITUTIONAL HERO",
        title: "Authority-First Corporate Legal Portal",
        caption: "Pairs verified SK Kemenkumham legality, Medan & Jakarta office credentials, and instant WhatsApp & Compro PDF actions."
      },
      {
        src: "/screenshots/tommysinulingga/practice.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "tommysinulingga.id/#services",
        badge: "16-PILLAR EXPLORER",
        title: "Dual-Track Non-Litigation & Litigation Architecture",
        caption: "Interactive pillar cards detailing scope of work, legal deliverables, and direct consultation triggers."
      },
      {
        src: "/screenshots/tommysinulingga/team.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "tommysinulingga.id/team",
        badge: "25-MEMBER DIRECTORY",
        title: "Filterable Advocates, Professors & Specialists",
        caption: "Division-based filtering and live keyword search across 10 licensed litigators, 6 professors/doctors, and 9 specialists."
      },
      {
        src: "/screenshots/tommysinulingga/media.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "tommysinulingga.id/media",
        badge: "VERIFIED CASE ARCHIVE",
        title: "Litigation Outcomes & 22 National Media Clippings",
        caption: "Structured case-win dossiers and national press/TV citations engineered for corporate due diligence."
      }
    ]
  },
  tifakafe: {
    title: "Tifa Kafe",
    subtitle: "24/7 VIP Room Reservation Engine & High-Conversion Digital Storefront",
    description: "<strong>Business Impact:</strong> Elevated a flagship hospitality venue in Medan with a 24/7 online VIP room booking engine and digital menu experience—capturing corporate and group reservations automatically without manual WhatsApp admin delays.<br><br><strong>How It Grows Bookings:</strong><ul style='margin-top: 0.8rem; margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.5rem;'><li><strong>Automated VIP Room Reservations:</strong> Guests check availability and lock in high-ticket VIP rooms online, reducing booking drop-off outside business hours.</li><li><strong>Instant Promo & Menu Publishing:</strong> Management updates seasonal campaigns, event packages, and pricing in real time without needing developer intervention.</li><li><strong>Sub-Second Mobile Load Speeds:</strong> Engineered for instant loading on mobile networks to maximize conversion from Instagram and Google Maps traffic.</li></ul>",
    role: "Lead Full-Stack Consultant",
    year: "2025",
    categories: ["fnb"],
    tags: ["VIP Booking", "Hospitality", "Conversion"],
    techStack: ["Next.js", "TypeScript", "TailwindCSS", "PostgreSQL", "Prisma"],
    liveLink: "https://tifakafe.co.id",
    accentGradient: "linear-gradient(135deg, #8B5A2B, #301b0d)",
    image: "/tifakafe_logo.png",
    invertLogo: true,
    featureHighlights: [
      { metric: "24/7 BOOKING", title: "Automated VIP Room Engine", detail: "Captures high-ticket corporate and group VIP room reservations round-the-clock without manual admin delays." },
      { metric: "3D SPATIAL WEB", title: "Interactive Venue Storytelling", detail: "Immersive Three.js / React Three Fiber scroll choreography showcasing ambiance, private rooms, and signature roasts." },
      { metric: "LIVE MENU", title: "Categorized Digital Menu", detail: "Fast-loading mobile menu with sticky category tabs and instant WhatsApp reservation routing." }
    ],
    screenshots: [
      {
        src: "/screenshots/tifakafe/hero.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "tifakafe.co.id",
        badge: "HOSPITALITY FLAGSHIP",
        title: "Atmospheric Storefront & Venue Showcase",
        caption: "Full-bleed hospitality hero engineered to convert Instagram and Google Maps visitors into table & VIP bookings."
      },
      {
        src: "/screenshots/tifakafe/vip-rooms.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "tifakafe.co.id/#vip",
        badge: "VIP RESERVATIONS",
        title: "Private VIP Experience Showcase",
        caption: "Dedicated VIP room walkthrough designed to sell high-margin private meetings and group dining packages."
      },
      {
        src: "/screenshots/tifakafe/menu.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "tifakafe.co.id/menu",
        badge: "DIGITAL MENU",
        title: "Multi-Category Menu & Direct Order CTA",
        caption: "Clean editorial price list with persistent category jump-links and floating reservation action."
      }
    ]
  },
  agen_pegadaian: {
    title: "Agen Pegadaian Syariah",
    subtitle: "B2B Agent Network Platform Scaling Nationwide Branchless Revenue",
    description: "<strong>Business Impact:</strong> Engineered the mobile and API platform that empowers thousands of independent businesses and individuals across Indonesia to operate as official branchless Pegadaian Syariah agents—expanding transaction volume without physical branch overhead.<br><br><strong>Key Capabilities:</strong><ul style='margin-top: 0.8rem; margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.5rem;'><li><strong>Real-Time Commission & Volume Tracking:</strong> Gives partner agents instant visibility into daily transaction payouts, fee earnings, and customer history.</li><li><strong>High-Security Third-Party Processing:</strong> Enforced strict KYC, data consent, and encrypted transaction signing for partner-led gold and financing transactions.</li><li><strong>High-Throughput API Gateway:</strong> Built to serve thousands of concurrent field agents nationwide with minimal latency.</li></ul>",
    role: "Mobile Application Developer",
    year: "2021 - 2023",
    categories: ["fintech", "erp"],
    tags: ["B2B Distribution", "Agent Network", "Fintech"],
    techStack: ["Native Android", "Spring Boot", "Microservices", "PostgreSQL"],
    liveLink: "https://pegadaian.co.id",
    playStoreLink: "https://play.google.com/store/apps/details?id=co.pegadaian.syariah.agen&hl=id",
    accentGradient: "linear-gradient(135deg, #0d9488, #115e59)",
    cardBadge: "B2B AGENT NETWORK",
    image: "/pegadaian_emblem_only.png",
    invertLogo: false,
    featureHighlights: [
      { metric: "NATIONWIDE B2B", title: "Branchless Agent Network", detail: "Empowers thousands of field agents across Indonesia to process gold and financing transactions without brick-and-mortar overhead." },
      { metric: "REAL-TIME PAYOUT", title: "Commission & Volume Ledger", detail: "Gives agents instant visibility into daily fee earnings, settled transactions, and customer histories." },
      { metric: "KYC + SIGNING", title: "Encrypted Partner Processing", detail: "Enforces strict KYC verification, data consent workflows, and signed transaction payloads at national scale." }
    ]
  },
  pegadaian: {
    title: "Pegadaian Digital Syariah",
    subtitle: "National Sharia Fintech Platform for Gold Investment & Financing (99%+ Crash-Free)",
    description: "<strong>Business Impact:</strong> Spearheaded the native mobile modernization of Indonesia's flagship Sharia pawn and gold-investment platform—delivering <strong>99%+ crash-free sessions</strong>, a <strong>40% drop in post-release defects</strong>, and bank-grade transaction security across a national user base.<br><br><strong>Enterprise Engineering Highlights:</strong><ul style='margin-top: 0.8rem; margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.5rem;'><li><strong>Full Legacy Modernization:</strong> Led the architectural migration from legacy Java/UIKit to modern Kotlin Coroutines and Swift (MVVM), dramatically improving checkout speed and app responsiveness.</li><li><strong>Fintech-Grade Security:</strong> Hardened financial transactions with SSL Certificate Pinning, Root/Jailbreak detection, Biometric Authentication, and AES/SHA-256 encryption.</li><li><strong>Marketing & Retention Automation:</strong> Integrated Firebase Analytics, Remote Config, and MoEngage to power targeted customer lifecycle campaigns and A/B tested conversion flows.</li><li><strong>Zero-Rollback CI/CD Delivery:</strong> Automated code quality gates via SonarQube, Jenkins, and OpenShift Container Platform (OCP).</li></ul>",
    role: "Mobile Team Lead",
    year: "2021 - 2024",
    categories: ["fintech"],
    tags: ["Enterprise Fintech", "99%+ Crash-Free", "iOS & Android"],
    techStack: ["Native Android", "Swift (iOS)", "Spring Boot", "Microservices", "PostgreSQL", "OpenShift"],
    liveLink: "https://pegadaiansyariah.co.id/web/",
    accentGradient: "linear-gradient(135deg, #008f39, #004d1a)",
    cardBadge: "CONSUMER FINTECH",
    image: "/pegadaian_emblem_only.png",
    invertLogo: false,
    featureHighlights: [
      { metric: "99%+ CRASH-FREE", title: "Enterprise Mobile Reliability", detail: "Modernized legacy Java & UIKit codebases into Kotlin Coroutines and Swift MVVM with <1% crash rate." },
      { metric: "-40% DEFECTS", title: "Automated CI/CD & Quality Gates", detail: "Zero-rollback annual releases enforced through SonarQube, Jenkins, JUnit, and OpenShift pipelines." },
      { metric: "BANK-GRADE", title: "SSL Pinning & Biometric Auth", detail: "Hardened gold & pawn transactions with Root/Jailbreak defense, biometrics, and AES/SHA-256 encryption." },
      { metric: "LIFECYCLE", title: "Firebase & MoEngage Growth", detail: "Powered A/B-tested conversion flows and automated customer retention campaigns nationwide." }
    ]
  },
  triing: {
    title: "Tring! by Pegadaian",
    subtitle: "High-Retention Financial Super-App with Gamified Customer Engagement",
    description: "<strong>Business Impact:</strong> Defined the core native mobile architecture for Pegadaian's next-generation lifestyle and financial super-app—combining gamified daily rewards with instant access to gold investments and financing to drive repeat customer retention.<br><br><strong>Key Outcomes:</strong><ul style='margin-top: 0.8rem; margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.5rem;'><li><strong>Retention Through Gamification:</strong> Engineered interactive reward loops that incentivize daily app opens and cross-sell core financial products.</li><li><strong>Native Performance at National Scale:</strong> Secured executive buy-in for a 100% Native (Swift/Kotlin) architecture, guaranteeing smooth UI performance and rock-solid stability during high-traffic national campaigns.</li><li><strong>Unified Ecosystem Access:</strong> Seamlessly connected lifestyle features with core loan, pawn, and gold-saving ledgers.</li></ul>",
    role: "Lead Mobile Developer",
    year: "2024 - 2025",
    categories: ["fintech"],
    tags: ["Super-App", "Customer Retention", "Fintech"],
    techStack: ["Native Android", "Swift (iOS)", "Spring Boot", "Microservices"],
    liveLink: "https://pegadaian.co.id/tring",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.pegadaiandigital&hl=id",
    iosLink: "https://apps.apple.com/us/app/tring-by-pegadaian/id1350501409",
    accentGradient: "linear-gradient(135deg, #ecfdf5, #a7f3d0)",
    image: "/TRING_by_Pegadaian.svg",
    invertLogo: false,
    featureHighlights: [
      { metric: "100% NATIVE", title: "Swift & Kotlin Super-App Core", detail: "Secured executive buy-in for pure native architecture to guarantee 60/120fps responsiveness during national spikes." },
      { metric: "GAMIFIED LOOP", title: "High-Retention Engagement", detail: "Daily reward mechanics drive repeat app opens and cross-sell Tabungan Emas, pawn, and financing services." },
      { metric: "UNIFIED LEDGER", title: "Lifestyle Meets Core Banking", detail: "Seamlessly connects consumer lifestyle features with Pegadaian's core gold-saving and loan microservices." }
    ],
    screenshots: [
      {
        src: "/screenshots/triing/landing.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "pegadaian.co.id/tring",
        badge: "NATIONAL SUPER-APP",
        title: "Tring! by Pegadaian Official Portal & App Preview",
        caption: "Public flagship showcase highlighting instant gold-balance tracking, savings telemetry, and iOS/Android App Store distribution."
      }
    ]
  },
  babyscheduler: {
    title: "BabyScheduler",
    subtitle: "Consumer Health & Infant Routine Analytics Web Application",
    description: "<strong>Business Impact:</strong> Designed and launched a consumer health web platform that replaces fragmented paper logs for new parents with real-time sleep, feeding, and developmental analytics.<br><br><strong>Key Capabilities:</strong><ul style='margin-top: 0.8rem; margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.5rem;'><li><strong>Real-Time Care Telemetry:</strong> One-tap logging dashboard for feeding intervals, sleep cycles, and daily care routines across multiple caregivers.</li><li><strong>Automated Smart Alerts:</strong> Configurable scheduling engine that notifies parents before upcoming feeding and rest windows.</li><li><strong>Developmental Pattern Analytics:</strong> Visualizes longitudinal health and sleep trends to help parents and pediatricians spot routine anomalies early.</li></ul>",
    role: "Full Stack Developer",
    year: "2026",
    categories: ["verticals"],
    tags: ["HealthTech", "Analytics", "Web App"],
    techStack: ["React", "TypeScript", "Vite", "Supabase", "Framer Motion", "PWA"],
    liveLink: "https://orionmonitor.vercel.app/",
    accentGradient: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
    image: "/babyscheduler_logo.png",
    invertLogo: false,
    featureHighlights: [
      { metric: "1-TAP LOGGING", title: "Real-Time Care Telemetry", detail: "Synchronizes feeding intervals, sleep cycles, diaper logs, and milk stash across multiple caregivers." },
      { metric: "SMART ALERTS", title: "Predictive Routine Windows", detail: "Configurable feeding, vaccination, and rest reminders keep parents ahead of upcoming care windows." },
      { metric: "TREND CHARTS", title: "Longitudinal Health Insights", detail: "Visualizes sleep, feeding, and milestone progression so parents and pediatricians spot routine shifts early." }
    ],
    screenshots: [
      {
        src: "/screenshots/babysheduler/app.webp",
        width: 780,
        height: 1688,
        device: "mobile",
        urlLabel: "orionmonitor.vercel.app",
        badge: "MOBILE PWA",
        title: "Family Care Portal & Multi-Caregiver Sign-In",
        caption: "Installable PWA mobile interface built with React, Framer Motion, and Supabase real-time household sync."
      }
    ]
  },
  soiltracker: {
    title: "Soil Tracker",
    subtitle: "AgriTech Field Telemetry & Land Operations Management Platform",
    description: "<strong>Business Impact:</strong> Architected the technical foundation for an agricultural field-monitoring and logistics platform—enabling plantation operators to digitize soil quality telemetry and field transport workflows.<br><br><strong>Key Capabilities:</strong><ul style='margin-top: 0.8rem; margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.5rem;'><li><strong>Field Metric Digitization:</strong> Centralizes soil condition records and land-plot diagnostics for data-driven crop management.</li><li><strong>Modular System Architecture:</strong> Designed a clean, extensible web architecture ready for IoT sensor ingestion and multi-site field reporting.</li></ul>",
    role: "IT & Architecture Consultant",
    year: "2025",
    categories: ["verticals", "erp"],
    tags: ["AgriTech", "Field Telemetry", "ERP"],
    techStack: ["TypeScript", "React", "REST APIs", "System Architecture"],
    liveLink: "https://github.com/gindaa/soil-tracker",
    accentGradient: "linear-gradient(135deg, #10b981, #047857)",
    image: "/soil_tracker_logo.png",
    invertLogo: false,
    featureHighlights: [
      { metric: "LIVE FLEET SSE", title: "Real-Time Trip Telemetry", detail: "Streams truck GPS coordinates, speed, and delivery milestones across plantation and earthworks sites." },
      { metric: "CROSS-PLATFORM", title: "Next.js Command + Flutter Driver", detail: "Pairs a Leaflet-powered operations dashboard with a native mobile driver client for field check-ins." },
      { metric: "AUDIT READY", title: "Site-to-Site Reconciliation", detail: "Replaces paper trip tickets with verifiable digital manifests and transport volume logs." }
    ],
    screenshots: [
      {
        src: "/screenshots/soiltracker/login.webp",
        width: 1440,
        height: 900,
        device: "desktop",
        urlLabel: "soil-track.internal/login",
        badge: "FLEET OPERATIONS",
        title: "Soil Track Fleet Monitoring Portal",
        caption: "Dark-mode operations gateway protecting live Leaflet fleet telemetry and site dispatch manifests."
      }
    ]
  },
  studious: {
    title: "Studious",
    subtitle: "Campus Operations ERP & Mobile Student Information System",
    description: "<strong>Business Impact:</strong> Extended an enterprise academic management platform into a native Android mobile ERP—digitizing attendance verification, course scheduling, and student administration for higher-education institutions.<br><br><strong>Key Capabilities:</strong><ul style='margin-top: 0.8rem; margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.5rem;'><li><strong>Real-Time Attendance & Academic Ledger:</strong> Eliminates paper roll-calls with instant mobile attendance logging and automated administrative reporting.</li><li><strong>Dynamic Course & Room Scheduling:</strong> Synchronizes lecture timetables, faculty assignments, and exam calendars directly to student devices.</li><li><strong>Native Enterprise Mobile Client:</strong> Translated complex web ERP workflows into a fast, offline-resilient native Android experience.</li></ul>",
    role: "Mobile Application Developer",
    year: "2020",
    categories: ["verticals", "erp"],
    tags: ["EdTech ERP", "Campus System", "Android"],
    techStack: ["Native Android", "Java", "REST APIs", "SQLite"],
    liveLink: "",
    accentGradient: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
    image: "/studious_logo.png",
    invertLogo: false,
    featureHighlights: [
      { metric: "MOBILE ERP", title: "Instant Attendance Ledger", detail: "Digitized classroom roll-calls with real-time student verification and automated academic reporting." },
      { metric: "LIVE TIMETABLE", title: "Course & Room Sync", detail: "Pushes lecture schedules, faculty changes, and exam calendars directly to student Android devices." },
      { metric: "SQLITE CACHE", title: "Offline-Resilient Client", detail: "Caches core timetables and student records locally for reliable access across low-signal campus zones." }
    ]
  },
  smarttb: {
    title: "SmartTB",
    subtitle: "Offline-First Public Health Field Telemetry for Nias Regency",
    description: "<strong>Business Impact:</strong> Engineered a dedicated offline-first mobile health (mHealth) platform for tuberculosis field workers in remote areas of Nias Regency—eliminating paper data loss in zero-connectivity villages and accelerating regional health reporting.<br><br><strong>Key Capabilities:</strong><ul style='margin-top: 0.8rem; margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.5rem;'><li><strong>100% Offline Field Capture:</strong> Local SQLite persistence allows healthcare workers to record patient screenings, symptoms, and treatment adherence without cellular coverage.</li><li><strong>Automated Background Sync:</strong> Intelligently queues and transmits encrypted patient records to the central health server the moment network connectivity is detected.</li><li><strong>Built for Remote Operations:</strong> Lightweight native Android footprint optimized for low-spec field devices and intermittent 2G/3G networks.</li></ul>",
    role: "Android Developer",
    year: "2019",
    categories: ["verticals"],
    tags: ["Public Health", "Offline-First", "Android"],
    techStack: ["Native Android", "Java", "SQLite Sync", "REST APIs"],
    liveLink: "",
    accentGradient: "linear-gradient(135deg, #ef4444, #991b1b)",
    image: "/smarttb_logo.png",
    invertLogo: false,
    featureHighlights: [
      { metric: "ZERO-SIGNAL", title: "100% Offline SQLite Capture", detail: "Healthcare workers record tuberculosis screenings and treatment adherence in remote Nias villages with zero cellular service." },
      { metric: "AUTO-SYNC", title: "Background Queue Recovery", detail: "Detects intermittent 2G/3G connectivity and automatically transmits queued patient records without data loss." },
      { metric: "LOW FOOTPRINT", title: "Built for Field Hardware", detail: "Lightweight native Android architecture tuned for entry-level field devices and rapid regional reporting." }
    ]
  }
};

export const experiencesData = [
  {
    id: "gingetsu",
    role: "Founder & Principal Solutions Architect",
    company: "PT Gingetsu Orbit System",
    date: "Oct 2025 - Present",
    shortDesc: "Partnering with businesses to replace manual bottlenecks with custom ERPs, offline-first POS ecosystems, and revenue-generating web & mobile platforms.",
    responsibilities: [
      "Construction & Project Finance ERP (Parallax Vault): Architected an enterprise contracting platform featuring Delta MC Progressive Billing & DP Recoupment, Fail-Closed Need-to-Know WBS/RBAC redaction, adaptive Ringkas/Detail project modes, and an offline-first IndexedDB v2 Mobile Field PWA (/m).",
      "Corporate LegalTech ERP (Aegis Meridian): Architected an end-to-end Law Firm Practice Management and Legal Accounting platform that automates partner fee-share settlements, centralizes case tracking, and eliminates missed court deadlines.",
      "Corporate Legal Portal (Tommy Sinulingga Law Firm): Delivered a bilingual (ID/EN) multi-page corporate web platform for a 25-member Medan & Jakarta law firm featuring a 16-pillar practice explorer, ⌘K search, legality vault, media archive, and multi-office consultation intake.",
      "Multi-Tenant F&B ERP & Offline POS (OrionOrbit): Built a zero-downtime Point of Sale, Kitchen Display System (KDS), financial ledger, and HR payroll suite that keeps stores selling even during internet outages.",
      "Automated Table Ordering & VIP Booking Engines (D'Boss Coffee, Tifa Kafe): Delivered live QRIS table-ordering systems synced directly to kitchen POS terminals and 24/7 VIP reservation engines that accelerate table turnover and capture high-ticket bookings.",
      "Vertical Consulting & R&D Systems (Soil Tracker, BabyScheduler): Architected specialized field-telemetry and consumer health analytics platforms across AgriTech and HealthTech."
    ],
    relatedProjects: ["alpha", "aegis", "parallaxvault", "tommysinulingga", "dboss", "tifakafe", "babyscheduler", "soiltracker"]
  },
  {
    id: "lead_pegadaian",
    role: "Lead Mobile Developer",
    company: "PT. Pegadaian",
    date: "Oct 2023 - Oct 2025",
    shortDesc: "Led native mobile architecture (Swift/Kotlin) and engineering pods for national fintech platforms—achieving 99%+ crash-free reliability and a 40% reduction in defects.",
    responsibilities: [
      "Core Architecture & Strategy: Defined the foundational technical architecture for the Tring! by Pegadaian super-app, securing executive buy-in for a 100% Native (Swift/Kotlin) strategy that guaranteed peak performance and security at national scale.",
      "Engineering Leadership: Led and mentored a cross-functional squad of 6 engineers across mobile and backend, cutting post-release defects by 40% through rigorous code review and Clean Architecture standards.",
      "Legacy Modernization: Spearheaded the end-to-end migration of Pegadaian Digital Syariah (Java → Kotlin; UIKit → Swift), eliminating legacy bottlenecks and accelerating feature delivery.",
      "99%+ Crash-Free Reliability & Zero Rollbacks: Established proactive Crashlytics telemetry and automated CI/CD release gates, maintaining a <1% crash rate and a 0% annual deployment rollback rate."
    ],
    relatedProjects: ["pegadaian", "triing"]
  },
  {
    id: "dev_pegadaian",
    role: "Mobile Application Developer",
    company: "PT. Pegadaian",
    date: "Jun 2021 - Oct 2023",
    shortDesc: "Engineered core gold-financing modules, nationwide B2B agent dashboards, and data-driven UI/UX revamps that boosted customer retention.",
    responsibilities: [
      "Revenue & Financing Modules: Engineered core transactional workflows for Pegadaian Syariah Digital and Agen Pegadaian Syariah, including Rahn, Tabungan Emas, Cicil Emas, and nationwide B2B agent commission tracking.",
      "Data-Driven Conversion Revamp: Integrated user behavior telemetry to identify drop-off points and execute a full UI/UX overhaul that improved checkout completion and retention.",
      "CI/CD & Automated Quality Gates: Built automated build and unit-testing pipelines (JUnit, Jenkins, SonarQube) to protect business-critical financial releases."
    ],
    relatedProjects: ["agen_pegadaian"]
  },
  {
    id: "digicorp",
    role: "Mobile Application Developer",
    company: "Digicorp",
    date: "Sep 2019 - Dec 2020",
    shortDesc: "Engineered native Android enterprise clients for campus & academic operations ERPs, optimizing stability and mobile workflow adoption.",
    responsibilities: [
      "Enterprise Mobile ERP (Studious): Engineered native Android clients for campus and student information systems, digitizing attendance verification and academic scheduling.",
      "Stability & Performance Tuning: Diagnosed and resolved core memory and API bottlenecks during enterprise beta rollouts."
    ],
    relatedProjects: ["studious"]
  },
  {
    id: "freelance",
    role: "Independent Mobile Consultant",
    company: "Regional Public Health & SMEs",
    date: "Jan 2018 - Aug 2019",
    shortDesc: "Architected offline-first Android field data collection and custom operational apps for remote regional deployments.",
    responsibilities: [
      "Offline-First Public Health Telemetry (SmartTB): Architected and deployed an offline-first tuberculosis tracking system for healthcare workers across Nias Regency, enabling zero-loss patient data capture in no-signal zones with automatic background sync."
    ],
    relatedProjects: ["smarttb"]
  }
];

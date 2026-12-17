/* ==========================================================================
   ARYASENA RIDSI MAULID — Portfolio Data & Interactive Engine
   100% Offline-Ready (No fetch() calls, works on localhost & file://)
   ========================================================================== */

// --- 1. CENTRALIZED PROFILE CONFIG ---
const PROFILE_CONFIG = {
  fullName: "Aryasena Ridsi Maulid",
  nickname: "Sena",
  email: "24050874194@mhs.unesa.ac.id",
  phone: "+62 858-9581-4283",
  location: "Surabaya, East Java, Indonesia",
  university: "Universitas Negeri Surabaya (UNESA)",
  major: "Bachelor of Electrical Engineering (S1 Teknik Elektro)",
  gpa: "3.50 / 4.00 (Semesters 1–4)",
  linkedinUrl: "https://www.linkedin.com/in/aryasena-ridsi-maulid-68241b310/",
  githubUrl: "https://github.com/Ichiokuu",
  instagramUrl: "https://www.instagram.com/aryasenarm_/",
  cvPath: "../Daily use/Aryasena Ridsi Maulid_24050874194.pdf"
};

// --- 2. CURATED 9 ENGINEERING PROJECTS (Verified Facts Only) ---
const PROJECTS_DATA = [
  {
    id: "smart-energy-metering",
    category: "industrial",
    categoryLabel: "INDUSTRIAL IIOT · MAGANG",
    jpTag: "エネルギー計測",
    year: "June – September 2026",
    role: "Electrical Engineering Intern · PT Pakuwon Jati Tbk",
    title: "Smart Energy Metering & Low-Cost IoT Prototype",
    shortSummary:
      "Industrial study of DFUN DFPM91 + Raspberry Pi (RS-485 Modbus-RTU) tenant sub-metering at Pakuwon City Mall, paired with a functional low-cost ESP32 + PZEM-004T V3.0 IoT prototype.",
    image: "assets/images/smart-metering.webp",
    imageCaption: "Dummy editorial visual — pending personal hardware/panel photo in assets/images/smart-metering.webp",
    metrics: ["85–90% Cost Reduction", ">98.5% Accuracy", "Modbus-RTU"],
    iconSvg: `<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>`,
    problem:
      "Legacy electromechanical induction kWh meters across mall tenant panels suffered mechanical wear, required manual walk-by readings, and lacked real-time power quality logging.",
    architecture:
      "Documented the industrial migration to DIN-rail DFUN DFPM91 digital meters daisy-chained over shielded RS-485 Modbus-RTU to a Raspberry Pi edge gateway. To bypass high industrial hardware costs for academic validation, built an equivalent low-cost 1-phase prototype using ESP32 + PZEM-004T V3.0 (100A CT, optocoupler-isolated UART2 Modbus-RTU at 9600 bps) with I2C display and Wi-Fi telemetry.",
    highlights: [
      "Practiced strict LOTO, SLD tracing, and preventive MEP checks (Main Transformer, LVMDP/SDP, Capacitor Bank, PLC).",
      "Achieved 0.16% average voltage error and 1.30% current error across tested AC loads, validated against 10 scientific references.",
      "Reduced prototype hardware cost by ~85–90% compared to industrial meter + SBC gateway setups."
    ],
    stack: ["ESP32", "PZEM-004T V3.0", "DFUN DFPM91", "RS-485 Modbus-RTU", "Raspberry Pi", "PUIL 2011 / LOTO"]
  },
  {
    id: "esp32-web-ide",
    category: "embedded",
    categoryLabel: "EMBEDDED TOOLING · WEB",
    jpTag: "ウェブIDE開発",
    year: "October 2026",
    role: "Creator & Full-Stack Embedded Developer",
    title: "ESP32 Cloud Web IDE",
    shortSummary:
      "Zero-install browser Arduino IDE for ESP32 DevKit: CodeMirror 5 C++ editor, remote Google Colab compilation via NDJSON streaming, and direct USB flashing through Web Serial API.",
    image: "assets/images/esp32-web-ide.webp",
    fitMode: "contain",
    imageCaption: "Live browser interface showing the C++ CodeMirror editor, Serial Monitor, and Build Output panels.",
    metrics: ["Web Serial API", "CP2102 & CH340", "MCP SSE Remote"],
    iconSvg: `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 20h8M12 18v2M8 9l-2 2 2 2M16 9l2 2-2 2M13 8l-2 6"/></svg>`,
    problem:
      "Installing full toolchains and ESP32 cores locally slows down quick classroom experiments and lightweight lab machines.",
    architecture:
      "Separated compilation and flashing cleanly: the frontend (HTML/CSS/JS, CodeMirror 5, xterm.js) sends Arduino sketches to a Python Flask + arduino-cli compiler running on Google Colab via Cloudflare Tunnel, streaming real-time NDJSON build logs back before flashing binaries straight over USB using esptool-js and DTR/RTS auto-reset sequences.",
    highlights: [
      "Supports both CP2102 and CH340 USB-to-UART bridges natively in desktop Chrome/Edge without local drivers/IDE.",
      "Integrated an MCP SSE Server on port 5001 allowing AI agents to inspect build logs and compile sketches remotely.",
      "Built automatic serial monitor disconnect/reconnect handoff around firmware flashing."
    ],
    stack: ["HTML/CSS/JS", "Web Serial API", "esptool-js", "CodeMirror 5", "xterm.js", "Python Flask", "arduino-cli", "MCP SSE"]
  },
  {
    id: "smart-hydroponic-iot",
    category: "industrial",
    categoryLabel: "IEEE EPICS · SMART AGRO",
    jpTag: "水耕栽培IoT",
    year: "2025 – Present",
    role: "Embedded Systems Developer · IEEE EPICS UNESA",
    title: "Smart Hydroponic IoT System",
    shortSummary:
      "Multi-sensor ESP32 monitoring and control system tracking pH, TDS, water level, and temperature in real time for educational urban farming applications.",
    image: "assets/images/hydroponic-iot.webp",
    imageCaption: "Dummy editorial visual — pending personal rig photo in assets/images/hydroponic-iot.webp",
    metrics: ["4 Sensor Channels", "Real-Time Control", "IEEE EPICS"],
    iconSvg: `<svg viewBox="0 0 24 24"><path d="M12 22c4-3 6-7 6-11a6 6 0 1 0-12 0c0 4 2 8 6 11z"/><path d="M12 10v12M12 14l3-2"/></svg>`,
    problem:
      "Educational hydroponic units require consistent nutrient concentration and water level regulation without manual testing every few hours.",
    architecture:
      "Designed an ESP32 microcontroller node interfacing pH, TDS, ultrasonic/float water-level, and temperature sensors into a unified telemetry loop with real-time monitoring and automated threshold control.",
    highlights: [
      "Collaborated across a multidisciplinary student team under IEEE EPICS UNESA.",
      "Engineered reliable sensor signal conditioning and periodic sampling loops for educational deployment.",
      "Structured telemetry data for accessible student monitoring and control experiments."
    ],
    stack: ["ESP32", "C++ / Arduino IDE", "pH & TDS Sensors", "Water Level & Temp", "IoT Telemetry"]
  },
  {
    id: "heart-monitoring-glove",
    category: "embedded",
    categoryLabel: "SAMSUNG INNOVATION CAMPUS",
    jpTag: "ウェアラブル医療",
    year: "2025",
    role: "Stage 3 Participant · Perfect Python Final Grade",
    title: "Heart Monitoring Glove (Wireless Real-Time)",
    shortSummary:
      "Wearable ESP32 biometric glove acquiring real-time pulse signals, rendering live BPM feedback on a local OLED screen, and streaming data wirelessly for remote monitoring.",
    image: "assets/images/wearable-glove.webp",
    imageCaption: "Wearable glove prototype mounting ESP32 and live BPM 65.0 OLED readout.",
    galleryImages: [
      { src: "assets/images/sic-assembly.webp", caption: "Circuit assembly & soldering during Samsung Innovation Campus" },
      { src: "assets/images/wearable-testing.webp", caption: "Breadboard & OLED smart alert verification" }
    ],
    metrics: ["ESP32 + OLED", "Wireless Live Data", "SIC Stage 3"],
    iconSvg: `<svg viewBox="0 0 24 24"><path d="M3 12h4l2.5-6 4 12 2.5-6H21"/></svg>`,
    problem:
      "Compact wearable health prototypes must sample noisy optical pulse signals accurately while keeping local display feedback and wireless updates responsive.",
    architecture:
      "Mounted an ESP32 and optical pulse sensor onto a wearable glove form factor, displaying live filtered heart-rate readouts on an I2C OLED screen while forwarding packets over Wi-Fi for remote visualization.",
    highlights: [
      "Completed Samsung Innovation Campus Stage 3 technology program with a Perfect Final Grade in Python.",
      "Integrated embedded sensor interfacing, signal smoothing, local OLED UI, and IoT wireless transmission.",
      "Demonstrated end-to-end wearable telemetry acquisition in project-based evaluation."
    ],
    stack: ["ESP32", "Pulse Sensor", "OLED I2C", "Wireless IoT", "Python", "Embedded C++"]
  },
  {
    id: "esp32-s3-tft-pin",
    category: "embedded",
    categoryLabel: "WEARABLE HARDWARE · OPTIMIZATION",
    jpTag: "小型TFTピン",
    year: "October 2026",
    role: "Hardware & Firmware Designer",
    title: "Wearable ESP32-S3 Round TFT GIF Player",
    shortSummary:
      "Battery-powered circular 1.28\" GC9A01 IPS badge pin driven by an ESP32-S3 SuperMini, optimized with 480-byte line-by-line decoding and 80 MHz SPI DMA.",
    image: "assets/images/tft-pin.webp",
    imageCaption: "Breadboard hardware prototype driving the circular GC9A01 SPI TFT display via ESP32.",
    metrics: ["480 B RAM Buffer", "80 MHz SPI", "4.4–7.3h Runtime"],
    iconSvg: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>`,
    problem:
      "Standard GIF decoders allocate full 57.6 KB framebuffers inside loop(), causing heap fragmentation, stuttering frames, and <1 hour battery life.",
    architecture:
      "Replaced the legacy LZW decoder with AnimatedGIF line-by-line streaming from LittleFS using a static 480-byte row buffer over an 80 MHz SPI bus. Disabled unused Wi-Fi/BT radios and tuned PWM backlight to 80%.",
    highlights: [
      "Cut total system current draw to ~58 mA on a 3.7V 1S Li-Po cell (TP4056/TP4054 USB-C charging).",
      "Extended estimated continuous runtime to ~4.4 hours (300 mAh) and ~7.3 hours (500 mAh).",
      "Achieved tear-free 240×240 IPS playback with zero dynamic heap allocation inside loop()."
    ],
    stack: ["ESP32-S3 SuperMini", "GC9A01 1.28\" TFT", "LittleFS", "AnimatedGIF", "PWM Power Tuning", "Li-Po 1S"]
  },
  {
    id: "proxmox-homelab",
    category: "infrastructure",
    categoryLabel: "LINUX & VIRTUALIZATION · 24/7",
    jpTag: "自宅サーバー",
    year: "November – December 2026",
    role: "Systems & Infrastructure Architect",
    title: "24/7 Self-Hosted Homelab Server (Proxmox VE)",
    shortSummary:
      "Low-power (~8–12W idle) always-on virtualization node built on an HP EliteDesk 800 G4 Mini running Proxmox VE 9.2.2, ZimaOS NAS, Debian 13 LXC containers, and Tailscale VPN.",
    image: "assets/images/homelab-server.webp",
    imageCaption: "HP EliteDesk 800 G4 Desktop Mini (Intel Core i5-8500T) homelab server unit with external power supply.",
    galleryImages: [
      { src: "assets/images/proxmox-setup.webp", caption: "Proxmox VE deployment alongside open HP EliteDesk 800 G4 internals" }
    ],
    metrics: ["8–12W Idle", "Proxmox VE 9.2.2", "Tailscale + SSH"],
    iconSvg: `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="6" rx="1"/><rect x="4" y="14" width="16" height="6" rx="1"/><circle cx="8" cy="7" r="0.8"/><circle cx="8" cy="17" r="0.8"/></svg>`,
    problem:
      "Needed an energy-efficient 24/7 local host for NAS file sharing, isolated Linux experimentation, and web service hosting without noisy, power-hungry rack gear.",
    architecture:
      "Evaluated 9 mini-PC candidates, configured BIOS virtualization (VT-x/VT-d, AHCI, auto-power-on after outage), and deployed Proxmox VE 9.2.2 on an Intel Core i5-8500T node. Partitioned workloads across a ZimaOS VM (NAS/Docker) and lightweight Debian 13 LXC containers secured via ed25519 SSH keys and Tailscale.",
    highlights: [
      "Measured full-gigabit LAN throughput and ~48 °C steady thermal operation via lm-sensors.",
      "Disabled unnecessary HA/Corosync daemons to preserve RAM and SSD endurance.",
      "Configured headless remote administration over encrypted Tailscale mesh VPN."
    ],
    stack: ["Proxmox VE 9.2.2", "Debian 13 LXC", "ZimaOS VM", "Tailscale VPN", "OpenSSH ed25519", "Linux"]
  },
  {
    id: "led-cube-4x4x4",
    category: "embedded",
    categoryLabel: "HARDWARE CRAFT · MULTIPLEXING",
    jpTag: "立体LEDキューブ",
    year: "2025",
    role: "Hardware Builder & Firmware Programmer",
    title: "LED Cube 4×4×4 Multiplexed Matrix",
    shortSummary:
      "Hand-soldered 64-LED 3D matrix controlled by an Arduino Nano using time-division multiplexing to render smooth spatial light animations with minimal I/O pins.",
    image: "assets/images/led-cube.webp",
    imageCaption: "Completed 64-LED 3D matrix lattice mounted onto its compact black control enclosure.",
    galleryImages: [
      { src: "assets/images/led-cube-build.webp", caption: "Workbench assembly of LED lattice and custom PCB" }
    ],
    metrics: ["64 LEDs (4³)", "Arduino Nano", "Multiplexed I/O"],
    iconSvg: `<svg viewBox="0 0 24 24"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>`,
    problem:
      "Driving 64 individual LEDs directly exceeds the digital I/O pin count of compact 8-bit microcontrollers.",
    architecture:
      "Constructed a rigid 4×4×4 common-cathode/layer lattice wired into 16 column buses and 4 layer planes, driven by an Arduino Nano scanning layers rapidly via C++ timing routines.",
    highlights: [
      "Performed precision soldering, mechanical jig alignment, and continuity troubleshooting across 64 joints.",
      "Programmed modular 3D animation sequences using bit-level column/layer addressing.",
      "Balanced refresh timing and current-limiting resistors for uniform LED brightness."
    ],
    stack: ["Arduino Nano", "C++", "Multiplexing", "Soldering & Hardware Debug"]
  },
  {
    id: "diy-12v-wifi-ups",
    category: "embedded",
    categoryLabel: "POWER ELECTRONICS · DIY",
    jpTag: "小型UPS電源",
    year: "Personal Build",
    role: "Hardware Builder & Power Assembly",
    title: "DIY 12V Mini UPS for Wi-Fi Router",
    shortSummary:
      "Wall-mounted 12V DC uninterruptible power supply keeping the home Wi-Fi router / ONT online during brief power interruptions, built with Kapton-insulated 18650 cells and a BMS/converter module.",
    image: "assets/images/ups-wifi.webp",
    imageCaption: "Wall-mounted 12V DIY UPS enclosure feeding the dual-antenna ISP router / ONT via DC barrel jack.",
    galleryImages: [
      { src: "assets/images/ups-wifi-build.webp", caption: "18650 pack assembly, Kapton insulation, BMS/converter PCB & multimeter check" }
    ],
    metrics: ["12V DC Output", "18650 Pack", "Wall-Mounted"],
    iconSvg: `<svg viewBox="0 0 24 24"><rect x="6" y="7" width="12" height="13" rx="2"/><path d="M9 7V4h6v3M12 11v5M10 13.5h4"/></svg>`,
    problem:
      "Brief residential grid outages immediately drop home internet routers and homelab connectivity, even when only low-wattage 12V DC backup is required.",
    architecture:
      "Packaged a multi-cell 18650 lithium battery pack insulated with Kapton tape alongside a green BMS/DC converter module inside a compact wall-mounted black enclosure with dual bottom status LEDs and a DC barrel output lead.",
    highlights: [
      "Assembled and insulated the 18650 lithium battery pack with Kapton tape inside a screwed plastic enclosure.",
      "Verified terminal voltage and wiring polarity using a ZOYI digital multimeter prior to live router deployment.",
      "Delivered uninterrupted 12V DC power directly to the dual-antenna Wi-Fi router / ONT."
    ],
    stack: ["18650 Li-ion Pack", "BMS / DC Converter", "12V DC Barrel", "Kapton Insulation", "Digital Multimeter"]
  },
  {
    id: "diy-4bay-slim-nas",
    category: "infrastructure",
    categoryLabel: "STORAGE HARDWARE · NAS",
    jpTag: "4ベイNAS",
    year: "Personal Build",
    role: "Hardware & Storage Builder",
    title: "DIY 4-Bay 2.5\" Slim HDD NAS Array",
    shortSummary:
      "Compact stacked 4-bay 2.5-inch slim SATA HDD array built with metal side brackets and four USB-to-SATA bridge PCBs for low-power home NAS expansion and local backup testing.",
    image: "assets/images/nas-4hdd.webp",
    imageCaption: "Stacked 4-bay 2.5-inch SATA HDD chassis with metal side rails and four USB-to-SATA bridge controllers.",
    metrics: ["4× 2.5\" SATA", "USB-to-SATA", "Compact Rack"],
    iconSvg: `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="4" rx="1"/><rect x="4" y="10" width="16" height="4" rx="1"/><rect x="4" y="16" width="16" height="4" rx="1"/></svg>`,
    problem:
      "Reclaiming multiple 2.5-inch laptop SATA hard drives for homelab storage requires rigid physical stacking, airflow spacing, and clean USB-to-SATA interfacing.",
    architecture:
      "Mounted four 2.5-inch slim SATA drives inside dual perforated metal side brackets, connecting each bay via individual USB-to-SATA bridge PCBs equipped with status LEDs and short looped USB data cables.",
    highlights: [
      "Organized four 2.5-inch SATA bays (including WD Scorpio Blue 320GB) into a single rigid portable stack.",
      "Exposed individual bridge PCB status LEDs for instant per-drive activity and power diagnostics.",
      "Paired cleanly with local PC and homelab file storage workflows."
    ],
    stack: ["2.5\" SATA HDDs", "USB-to-SATA Bridge", "Metal Bracket Frame", "Home NAS Storage"]
  }
];

// --- 3. 8 VERTICAL SKILL SPINES (Matches Reference Bottom-Left Shelf) ---
const SKILL_SPINES = [
  {
    id: 1,
    label: "Embedded & MCU",
    jp: "組込制御",
    summary: "Firmware architecture, peripheral buses, and low-memory microcontroller optimization.",
    items: ["ESP32 / ESP32-S3", "Arduino Nano & Uno", "C / C++ (Arduino IDE)", "SPI (80 MHz) / I2C / UART", "LittleFS & Line Buffering", "Li-Po Power Management"]
  },
  {
    id: 2,
    label: "Industrial IoT",
    jp: "産業IoT",
    summary: "Bridging field electrical instruments with edge gateways and remote telemetry.",
    items: ["Modbus-RTU (RS-485 & UART)", "DFUN DFPM91 Smart Meter", "PZEM-004T V3.0 + CT 100A", "Raspberry Pi Edge Gateway", "pH / TDS / Pulse Sensors", "Real-Time IoT Dashboards"]
  },
  {
    id: 3,
    label: "Electrical & MEP",
    jp: "電気設備",
    summary: "Commercial building electrical maintenance learned on-site at PT Pakuwon Jati Tbk.",
    items: ["Main Transformer & LVMDP/SDP", "Capacitor Bank (cos phi)", "Single Line Diagram (SLD)", "LOTO & K3 Listrik (PUIL 2011)", "Clamp Meter & Multimeter", "Tenant Sub-Meter Migration"]
  },
  {
    id: 4,
    label: "Control & Sim",
    jp: "制御工学",
    summary: "Undergraduate Electrical Engineering foundation in control systems and power simulation.",
    items: ["Control Systems Fundamentals", "PLC Panel Observation", "MATLAB", "ETAP Power Simulation", "AC Power & Error Analysis", "Sensor Calibration"]
  },
  {
    id: 5,
    label: "Software & Web",
    jp: "ソフトウェア",
    summary: "Full-stack browser tooling and Python automation with zero unnecessary bloat.",
    items: ["Python (Perfect Grade — SIC)", "Flask & NDJSON Streaming", "HTML5 / CSS3 / Vanilla JS", "Web Serial API & esptool-js", "CodeMirror 5 & xterm.js", "MCP SSE Tooling"]
  },
  {
    id: 6,
    label: "Linux & Homelab",
    jp: "サーバー",
    summary: "Self-hosted virtualization, container isolation, DIY NAS arrays, and secure headless administration.",
    items: ["Proxmox VE 9.2.2", "Debian 13 LXC Containers", "ZimaOS VM & NAS", "DIY 4-Bay SATA NAS", "Tailscale Mesh VPN", "OpenSSH (ed25519)", "Cloudflare Tunnel"]
  },
  {
    id: 7,
    label: "Hardware & PCB",
    jp: "回路設計",
    summary: "Hands-on prototyping from breadboard verification and power assembly to enclosure checks.",
    items: ["Basic Electronics", "PCB Design Fundamentals", "12V Li-ion UPS & BMS", "Optocoupler Isolation", "GC9A01 TFT & I2C OLED", "Soldering & Crimping"]
  },
  {
    id: 8,
    label: "Languages & Docs",
    jp: "言語・記録",
    summary: "Clear technical documentation and trilingual communication mindset.",
    items: ["Indonesian (Native)", "English (Technical & Academic)", "Japanese (JLPT N5 Prep)", "IEEE & UNESA Technical Writing", "Obsidian Knowledge Systems", "Team Leadership (IEEE / IT)"]
  }
];

// --- 4. 14 GALLERY SNAPSHOTS (12 Real Photos + 2 Pending Dummy Visuals) ---
const GALLERY_DATA = [
  {
    id: "g-ups",
    title: "DIY 12V Mini Wi-Fi UPS",
    tag: "12V WIFI UPS",
    jp: "小型UPS電源",
    date: "Personal Build · 12V Backup",
    image: "assets/images/ups-wifi.webp",
    caption: "Wall-mounted 12V DIY uninterruptible power supply feeding the dual-antenna Wi-Fi router / ONT via DC barrel jack."
  },
  {
    id: "g-wearable",
    title: "Wearable Biometric Glove",
    tag: "WEARABLE GLOVE",
    jp: "生体センサー",
    date: "SIC Stage 3 · 2025",
    image: "assets/images/wearable-glove.webp",
    caption: "Wearable Heart Monitoring Glove running ESP32 with live BPM 65.0 output on an I2C OLED display."
  },
  {
    id: "g-webide",
    title: "ESP32 Cloud Web IDE",
    tag: "ESP32 WEB IDE",
    jp: "開発環境",
    date: "Browser Flashing · 2026",
    image: "assets/images/esp32-web-ide.webp",
    fitMode: "contain",
    caption: "Zero-install ESP32 Cloud Web IDE running locally with C++ CodeMirror editor, Serial Monitor, and Build Output panels."
  },
  {
    id: "g-tft",
    title: "Circular 1.28\" GC9A01 Pin",
    tag: "ROUND TFT PIN",
    jp: "円形液晶",
    date: "ESP32-S3 · 2026",
    image: "assets/images/tft-pin.webp",
    caption: "Breadboard prototype driving a circular GC9A01-style SPI TFT display module from an ESP32 DevKit."
  },
  {
    id: "g-homelab",
    title: "Proxmox Mini PC Node",
    tag: "PROXMOX MINI PC",
    jp: "自宅サーバ",
    date: "Proxmox VE · 2026",
    image: "assets/images/homelab-server.webp",
    caption: "HP EliteDesk 800 G4 Desktop Mini (Intel Core i5-8500T) homelab server unit alongside its external power brick."
  },
  {
    id: "g-nas",
    title: "DIY 4-Bay 2.5\" Slim NAS Array",
    tag: "4-BAY SLIM NAS",
    jp: "4ベイNAS",
    date: "Personal Build · Storage",
    image: "assets/images/nas-4hdd.webp",
    caption: "Stacked 4-bay 2.5-inch SATA HDD rack with metal side brackets and four active USB-to-SATA bridge controllers."
  },
  {
    id: "g-ledcube",
    title: "LED Cube 4×4×4 Matrix",
    tag: "LED CUBE 4X4X4",
    jp: "立体LED",
    date: "Arduino Nano · 2025",
    image: "assets/images/led-cube.webp",
    caption: "Completed 64-LED soldered 3D wire lattice mounted onto its compact black control enclosure."
  },
  {
    id: "g-sic-build",
    title: "SIC Circuit Assembly",
    tag: "SIC ASSEMBLY",
    jp: "回路組立",
    date: "SIC Stage 3 · 2025",
    image: "assets/images/sic-assembly.webp",
    caption: "Hands-on circuit assembly, relay wiring, and soldering during Samsung Innovation Campus prototyping."
  },
  {
    id: "g-ups-build",
    title: "12V UPS Bench Assembly",
    tag: "UPS WORKBENCH",
    jp: "電源製作",
    date: "Personal Build · Bench",
    image: "assets/images/ups-wifi-build.webp",
    caption: "18650 lithium pack insulated with Kapton tape, BMS/DC converter PCB, enclosure box, and multimeter check."
  },
  {
    id: "g-proxmox-setup",
    title: "Proxmox VE Deployment & Teardown",
    tag: "PROXMOX SETUP",
    jp: "仮想化設定",
    date: "Proxmox VE 9.2 · 2026",
    image: "assets/images/proxmox-setup.webp",
    caption: "Proxmox VE dashboard running on the laptop beside the open HP EliteDesk 800 G4 internal SSD and blower fan."
  },
  {
    id: "g-wearable-test",
    title: "OLED Smart Alert Verification",
    tag: "OLED TESTING",
    jp: "動作確認",
    date: "Prototyping · 2025",
    image: "assets/images/wearable-testing.webp",
    caption: "Breadboard sensor integration verifying real-time status readouts on a 4-pin I2C OLED display."
  },
  {
    id: "g-cube-build",
    title: "LED Cube & PCB Workbench",
    tag: "CUBE WORKBENCH",
    jp: "はんだ作業",
    date: "Arduino Nano · 2025",
    image: "assets/images/led-cube-build.webp",
    caption: "Workbench view showing the partially wired LED lattice, custom milled PCB, desoldering pump, and battery holder."
  },
  {
    id: "g-metering",
    title: "Smart Energy Metering Bench",
    tag: "SMART METERING",
    jp: "電力計",
    date: "Pakuwon Internship · 2026",
    image: "assets/images/smart-metering.webp",
    caption: "Dummy editorial visual representing DIN-rail digital kWh sub-metering and Modbus RS-485 wiring (pending personal photo)."
  },
  {
    id: "g-hydro",
    title: "Smart Hydroponic IoT Channel",
    tag: "HYDROPONIC IOT",
    jp: "水耕栽培",
    date: "IEEE EPICS · 2025–2026",
    image: "assets/images/hydroponic-iot.webp",
    caption: "Dummy editorial visual of a clean indoor hydroponic channel with embedded sensor probes (pending team photo)."
  }
];

// ==========================================================================
// 5. DOM INITIALIZATION & INTERACTIVE BEHAVIORS
// ==========================================================================
document.documentElement.classList.add("js-ready");

document.addEventListener("DOMContentLoaded", () => {
  initScrollProgress();
  initScrollReveals();
  initMonogramStamp();
  initMobileNav();
  initParallaxImages();
  hydrateProfileLinks();

  // Page-specific initializers
  renderFeaturedHomeProjects();
  renderProjectsPage();
  renderSkillSpines();
  renderGalleryPage();
  initContactSection();
  initModalHandlers();
});

/* --- Scroll Progress Hairline --- */
function initScrollProgress() {
  const bar = document.querySelector(".scroll-progress");
  if (!bar) return;

  let ticking = false;
  const update = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    bar.style.width = `${pct.toFixed(2)}%`;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  update();
}

/* --- Scroll Reveal Observer (Never leaves elements invisible) --- */
function initScrollReveals() {
  const items = document.querySelectorAll(".reveal, .reveal-line");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
  );

  items.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      el.classList.add("is-visible");
    } else {
      observer.observe(el);
    }
  });
}

function observeNewReveals(container) {
  if (!container) return;
  const els = container.querySelectorAll(".reveal, .reveal-line");
  els.forEach((el) => el.classList.add("is-visible"));
}

/* --- Rotating Square Monogram Stamp --- */
function initMonogramStamp() {
  const btns = document.querySelectorAll(".monogram-btn");
  btns.forEach((btn) => {
    let angle = 0;
    const box = btn.querySelector(".monogram-box");
    btn.addEventListener("click", (e) => {
      // Allow link navigation on second click or rotate on stamp button
      if (btn.tagName === "BUTTON") {
        e.preventDefault();
        angle = (angle + 90) % 360;
        if (box) box.style.transform = `rotate(${angle}deg)`;
      }
    });
  });
}

/* --- Mobile Navigation Drawer --- */
function initMobileNav() {
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close ×" : "Menu ≡";
  };

  toggle.addEventListener("click", () => {
    setOpen(!drawer.classList.contains("is-open"));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) setOpen(false);
  });
}

/* --- Subtle Scroll Parallax for Selected Frames --- */
function initParallaxImages() {
  const frames = document.querySelectorAll(".parallax-img");
  if (!frames.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let ticking = false;
  const update = () => {
    frames.forEach((img) => {
      const rect = img.getBoundingClientRect();
      const centerOffset = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
      const shift = Math.max(-12, Math.min(12, centerOffset * -16));
      img.style.transform = `translateY(${shift.toFixed(1)}px) scale(1.04)`;
    });
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
}

/* --- Hydrate Global Links --- */
function hydrateProfileLinks() {
  document.querySelectorAll("[data-profile-link]").forEach((el) => {
    const key = el.getAttribute("data-profile-link");
    if (key === "linkedin") el.setAttribute("href", PROFILE_CONFIG.linkedinUrl);
    if (key === "github") el.setAttribute("href", PROFILE_CONFIG.githubUrl);
    if (key === "instagram") el.setAttribute("href", PROFILE_CONFIG.instagramUrl);
    if (key === "email") el.setAttribute("href", `mailto:${PROFILE_CONFIG.email}`);
    if (key === "phone") el.setAttribute("href", `tel:${PROFILE_CONFIG.phone.replace(/[^+\d]/g, "")}`);
  });
}

/* --- Card Builder Helper (Shared across Home & Projects) --- */
function createProjectCardHTML(proj, index) {
  const delayClass = index % 2 === 1 ? "delay-1" : "";
  const containClass = proj.fitMode === "contain" ? " is-contain" : "";
  const metricsHTML = proj.metrics
    .map((m) => `<span class="metric-chip">${escapeHtml(m)}</span>`)
    .join("");

  return `
    <article class="project-card reveal ${delayClass}" data-category="${escapeHtml(proj.category)}">
      <div>
        <div class="card-top-bar">
          <div>
            <p class="eyebrow eyebrow--muted">${escapeHtml(proj.categoryLabel)}</p>
            <p class="mono-meta" style="margin-top:0.25rem;">${escapeHtml(proj.year)}</p>
          </div>
          <div class="card-badge" aria-hidden="true">${proj.iconSvg}</div>
        </div>
        <div class="card-photo-frame${containClass}">
          <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.title)}" loading="lazy" />
          <span class="card-tag-jp">${escapeHtml(proj.jpTag)}</span>
        </div>
        <h3 class="card-title">${escapeHtml(proj.title)}</h3>
        <p class="card-summary">${escapeHtml(proj.shortSummary)}</p>
      </div>
      <div>
        <div class="card-metrics">${metricsHTML}</div>
        <button type="button" class="read-more-link" data-open-project="${escapeHtml(proj.id)}">
          Read more <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  `;
}

/* --- Home Page: Render Top 2 Featured Projects --- */
function renderFeaturedHomeProjects() {
  const host = document.getElementById("featuredProjectsGrid");
  if (!host) return;
  const featured = PROJECTS_DATA.slice(0, 2);
  host.innerHTML = featured.map((p, idx) => createProjectCardHTML(p, idx)).join("");
  observeNewReveals(host);
}

/* --- Projects Page: Render All 7 + Category Filter --- */
function renderProjectsPage() {
  const host = document.getElementById("allProjectsGrid");
  if (!host) return;

  host.innerHTML = PROJECTS_DATA.map((p, idx) => createProjectCardHTML(p, idx)).join("");
  observeNewReveals(host);

  const filterBtns = document.querySelectorAll("[data-filter]");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));

      host.querySelectorAll(".project-card").forEach((card) => {
        const match = target === "all" || card.getAttribute("data-category") === target;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

/* --- About Page: Interactive Vertical Skill Spines --- */
function renderSkillSpines() {
  const grid = document.getElementById("skillSpinesGrid");
  const detail = document.getElementById("skillDetailSheet");
  if (!grid || !detail) return;

  let activeId = SKILL_SPINES[0].id;

  const renderDetail = (spine) => {
    const pills = spine.items.map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`).join("");
    detail.innerHTML = `
      <div>
        <p class="eyebrow eyebrow--muted">0${spine.id} · ${escapeHtml(spine.jp)}</p>
        <h3 class="card-title" style="margin-top:0.35rem;">${escapeHtml(spine.label)}</h3>
        <p class="prose">${escapeHtml(spine.summary)}</p>
      </div>
      <div>
        <p class="eyebrow" style="margin-bottom:0.85rem;">Verified Tools & Competencies</p>
        <div class="skill-pill-list">${pills}</div>
      </div>
    `;
  };

  grid.innerHTML = SKILL_SPINES.map((s) => `
    <button type="button" class="skill-spine ${s.id === activeId ? "is-active" : ""}" data-spine="${s.id}" aria-pressed="${s.id === activeId}">
      <span class="spine-num">${s.id}</span>
      <span class="spine-label">${escapeHtml(s.label)}</span>
      <span class="spine-jp">${escapeHtml(s.jp)}</span>
    </button>
  `).join("");

  renderDetail(SKILL_SPINES[0]);

  grid.querySelectorAll(".skill-spine").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-spine"));
      activeId = id;
      grid.querySelectorAll(".skill-spine").forEach((b) => {
        const isCurrent = Number(b.getAttribute("data-spine")) === id;
        b.classList.toggle("is-active", isCurrent);
        b.setAttribute("aria-pressed", String(isCurrent));
      });
      const chosen = SKILL_SPINES.find((s) => s.id === id);
      if (chosen) renderDetail(chosen);
    });
  });
}

/* --- Gallery Page & Home Preview Strip --- */
function renderGalleryPage() {
  const stackedHost = document.getElementById("galleryStacked");
  const stripHost = document.getElementById("galleryStrip");
  const extraHost = document.getElementById("galleryExtra");

  const tileMarkup = (item, withCenterTag = false) => {
    const containClass = item.fitMode === "contain" ? " is-contain" : "";
    return `
    <button type="button" class="gallery-tile${containClass}" data-open-lightbox="${escapeHtml(item.id)}" aria-label="Expand ${escapeHtml(item.title)}">
      <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
      ${withCenterTag ? `<span class="gallery-center-tag">${escapeHtml(item.tag)}</span>` : `<span class="viewfinder-box" aria-hidden="true"></span>`}
    </button>
  `;
  };

  if (stackedHost) {
    stackedHost.innerHTML = GALLERY_DATA.slice(0, 2).map((item) => tileMarkup(item, false)).join("");
  }
  if (stripHost) {
    stripHost.innerHTML = GALLERY_DATA.slice(2, 5).map((item) => tileMarkup(item, true)).join("");
  }
  if (extraHost) {
    extraHost.innerHTML = GALLERY_DATA.slice(5).map((item) => tileMarkup(item, true)).join("");
  }
}

/* --- Contact Section: Copy Email & Interactive Postcard --- */
function initContactSection() {
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      let copied = false;
      try {
        await navigator.clipboard.writeText(PROFILE_CONFIG.email);
        copied = true;
      } catch {
        const ta = document.createElement("textarea");
        ta.value = PROFILE_CONFIG.email;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand("copy");
        document.body.removeChild(ta);
      }
      if (copied) {
        copyBtn.textContent = "Copied ✓";
        setTimeout(() => { copyBtn.textContent = "Copy"; }, 2000);
      }
    });
  }

  const form = document.getElementById("postcardForm");
  const stamp = document.getElementById("postcardStamp");
  const feedback = document.getElementById("postcardFeedback");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.querySelector("#senderName")?.value.trim() || "Visitor";
    const senderEmail = form.querySelector("#senderEmail")?.value.trim() || "";
    const msg = form.querySelector("#senderMessage")?.value.trim() || "";

    if (stamp) {
      stamp.classList.add("is-stamped");
      stamp.innerHTML = "<span>すみ</span><span>SENT</span>";
    }
    if (feedback) {
      feedback.textContent = `Arigatou, ${name} — opening your mail draft to ${PROFILE_CONFIG.email}...`;
    }

    const subject = encodeURIComponent(`[Portfolio Inquiry] from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${senderEmail})\n\n${msg}`);
    setTimeout(() => {
      window.location.href = `mailto:${PROFILE_CONFIG.email}?subject=${subject}&body=${body}`;
    }, 450);
  });
}

/* --- Modals (Project Case Study & Gallery Lightbox) --- */
function initModalHandlers() {
  const projectModal = document.getElementById("projectModal");
  const projectBody = document.getElementById("projectModalBody");
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxMeta = document.getElementById("lightboxMeta");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCaption = document.getElementById("lightboxCaption");

  let currentGalleryIndex = 0;

  const closeAll = () => {
    projectModal?.classList.remove("is-open");
    lightboxModal?.classList.remove("is-open");
    document.body.classList.remove("modal-open");
  };

  const openProject = (id) => {
    const proj = PROJECTS_DATA.find((p) => p.id === id);
    if (!proj || !projectModal || !projectBody) return;

    const containClass = proj.fitMode === "contain" ? " is-contain" : "";
    const highlights = proj.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
    const stack = proj.stack.map((s) => `<span class="metric-chip">${escapeHtml(s)}</span>`).join("");
    const extraPhotosHTML = Array.isArray(proj.galleryImages) && proj.galleryImages.length
      ? `
        <p class="eyebrow" style="margin-top:1.25rem;margin-bottom:0.4rem;">Build &amp; Testing Documentation</p>
        <div class="modal-gallery-strip">
          ${proj.galleryImages.map((g) => `
            <figure class="modal-gallery-item">
              <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.caption)}" loading="lazy" />
              <figcaption>${escapeHtml(g.caption)}</figcaption>
            </figure>
          `).join("")}
        </div>
      `
      : "";

    projectBody.innerHTML = `
      <p class="eyebrow eyebrow--muted">${escapeHtml(proj.categoryLabel)} · ${escapeHtml(proj.jpTag)}</p>
      <h2 class="card-title" style="font-size:clamp(1.7rem,3vw,2.3rem);margin-top:0.45rem;">${escapeHtml(proj.title)}</h2>
      <p class="mono-meta">${escapeHtml(proj.role)} · ${escapeHtml(proj.year)}</p>
      <div class="modal-cover${containClass}">
        <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.title)}" />
      </div>
      <p class="mono-meta" style="margin-top:-0.9rem;margin-bottom:1.25rem;">${escapeHtml(proj.imageCaption)}</p>
      <div class="modal-meta-grid">
        <div>
          <p class="eyebrow" style="margin-bottom:0.4rem;">Engineering Challenge</p>
          <p class="prose" style="font-size:0.96rem;">${escapeHtml(proj.problem)}</p>
        </div>
        <div>
          <p class="eyebrow" style="margin-bottom:0.4rem;">System Architecture</p>
          <p class="prose" style="font-size:0.96rem;">${escapeHtml(proj.architecture)}</p>
        </div>
      </div>
      ${extraPhotosHTML}
      <p class="eyebrow" style="margin-bottom:0.55rem;">Measured Outcomes & Verification</p>
      <ul class="timeline-bullets" style="margin-bottom:1.4rem;">${highlights}</ul>
      <p class="eyebrow" style="margin-bottom:0.55rem;">Technical Stack</p>
      <div class="card-metrics">${stack}</div>
    `;

    projectModal.classList.add("is-open");
    document.body.classList.add("modal-open");
  };

  const openLightbox = (index) => {
    if (!lightboxModal || !lightboxImg) return;
    currentGalleryIndex = (index + GALLERY_DATA.length) % GALLERY_DATA.length;
    const item = GALLERY_DATA[currentGalleryIndex];
    const imgWrap = lightboxImg.closest(".lightbox-img-wrap");
    if (imgWrap) imgWrap.classList.toggle("is-contain", item.fitMode === "contain");
    lightboxImg.src = item.image;
    lightboxImg.alt = item.title;
    if (lightboxMeta) lightboxMeta.textContent = `${item.tag} · ${item.jp} · ${item.date}`;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxCaption) lightboxCaption.textContent = item.caption;

    lightboxModal.classList.add("is-open");
    document.body.classList.add("modal-open");
  };

  document.addEventListener("click", (e) => {
    const projTrigger = e.target.closest("[data-open-project]");
    if (projTrigger) {
      openProject(projTrigger.getAttribute("data-open-project"));
      return;
    }

    const lbTrigger = e.target.closest("[data-open-lightbox]");
    if (lbTrigger) {
      const id = lbTrigger.getAttribute("data-open-lightbox");
      const idx = GALLERY_DATA.findIndex((g) => g.id === id);
      openLightbox(idx >= 0 ? idx : 0);
      return;
    }

    if (e.target.closest("[data-close-modal]") || e.target.classList.contains("modal-backdrop")) {
      closeAll();
    }
  });

  document.getElementById("lbPrev")?.addEventListener("click", () => openLightbox(currentGalleryIndex - 1));
  document.getElementById("lbNext")?.addEventListener("click", () => openLightbox(currentGalleryIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
    if (lightboxModal?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") openLightbox(currentGalleryIndex - 1);
      if (e.key === "ArrowRight") openLightbox(currentGalleryIndex + 1);
    }
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

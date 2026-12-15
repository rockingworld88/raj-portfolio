// ── UPDATE YOUR PERSONAL DETAILS HERE ──────────────────────────────
export const personal = {
  name: 'Rajendra Singh',
  preferredName: 'Raj',
  title: 'Electrical & Automation Engineer',
  subtitle: 'Technology Support Manager',
  email: 'razuusingh@gmail.com',
  phone: '682-380-0716',
  location: 'Haslet, TX',
  linkedin: 'https://www.linkedin.com/in/rajendra-singh-997a49275/',
  github: 'https://github.com/rockingworld88',
  resume: '/Rajendra_Singh_Resume.pdf',
}

export const summary =
  'Electrical and automation engineering professional with over 10 years of technical experience spanning industrial automation, RF and telecom systems, and production support. Lead technical support and automation project coordination for high-throughput mobile device processing, including 5G RF test system calibration, robotic integration, validation, troubleshooting, and operational handover. Combine engineering analysis with cross-functional coordination, technical documentation, and practical problem solving. Holds a Master of Science in Electrical Engineering from Ohio University (December 2026) and a Master of Science in Electronics & Communication Engineering from Sharda University. Published researcher in RF and antenna design.'

export const typingTitles = [
  'Electrical Engineer',
  'Technology Support Manager',
  'RF Engineer',
  'Product Support Engineer',
  'System Integration Support',
]

export const stats = [
  { value: 10, suffix: '+', label: 'Years Technical Experience', icon: 'Clock' },
  { value: 3, suffix: '', label: 'Published Research Papers', icon: 'FileText' },
  { value: 5, suffix: '', label: 'Companies & Roles', icon: 'Briefcase' },
  { value: 3, suffix: '', label: 'Languages Spoken', icon: 'Globe' },
]

export const skills = [
  {
    category: 'Electrical & Automation',
    icon: 'Zap',
    color: 'blue',
    items: [
      'Electrical systems troubleshooting & analysis',
      'Industrial automation & equipment support',
      'Electrical schematics & system diagrams',
      'Hardware & software debugging',
      'System integration support',
      'Installation, configuration & calibration',
    ],
  },
  {
    category: 'Production & Technical Support',
    icon: 'Settings',
    color: 'cyan',
    items: [
      'Root cause analysis',
      'Technical problem solving',
      'Production support & optimization',
      'Technical documentation & reporting',
      'Troubleshooting procedure development',
      'Cross-functional team support',
    ],
  },
  {
    category: 'RF / Telecom / Networked Systems',
    icon: 'Radio',
    color: 'green',
    items: [
      '5G NR RF testing, shield-box calibration & device validation',
      'RF diagnostics & performance analysis',
      'CPW-fed, microstrip patch and UWB antenna design',
      'S-parameter, impedance bandwidth and axial ratio analysis',
      'Telecom infrastructure support',
      'Site verification & acceptance testing',
      'Coverage & capacity troubleshooting',
      'Linux & Windows environments',
      'Networked systems support',
    ],
  },
  {
    category: 'Project & Team Coordination',
    icon: 'Users',
    color: 'purple',
    items: [
      'Engineering & operations coordination',
      'Supplier coordination',
      'Automation project management & technical leadership',
      'Safety & operational alignment',
      'Field activity management',
      'Technician training',
    ],
  },
]

export const projects = [
  {
    id: 6, num: '01', title: '5G RF Test System Integration',
    short: 'Automated RF testing for mobile device qualification.',
    problem: 'High-throughput device processing requires repeatable RF measurements across multiple device families.',
    role: 'Coordinate shield-box calibration, device fixtures, test workflow integration, model qualification, troubleshooting and validation handover.',
    areas: ['5G NR', 'RF Calibration', 'Shield Boxes', 'Device Validation', 'System Integration'],
    impact: 'Established a structured approach to calibration, model onboarding and production readiness; ongoing validation and expansion.',
    icon: 'Radio', color: 'green',
  },
  {
    id: 7, num: '02', title: 'Mobile Device Processing Automation',
    short: 'Integrated automated testing, grading and robotic handling workflows.',
    problem: 'Device processing requires consistent functional checks, cosmetic inspection and reliable routing.',
    role: 'Coordinate technical support, robotic recovery, workflow validation, defect investigation and cross-functional deployment activities.',
    areas: ['Robotics', 'Functional Testing', 'Cosmetic Grading', 'Workflow Integration', 'Root Cause Analysis'],
    impact: 'Support repeatable validation and operational handover while identifying opportunities to improve reliability and reduce manual intervention.',
    icon: 'Bot', color: 'cyan',
  },
  {
    id: 1,
    num: '03',
    title: 'Industrial Automation Support',
    short: 'Full-lifecycle support for robotic systems and automated production lines.',
    problem: 'Production environments required reliable automation support across robotic cells, conveyors, and integrated electrical systems with minimal downtime tolerance.',
    role: 'Provided hands-on technical support for automation systems: installation, configuration, calibration, and ongoing troubleshooting of electrical components and robotic equipment in high-throughput lines.',
    areas: ['Industrial Robots', 'Conveyor Systems', 'Electrical Wiring', 'PLC/Control Systems', 'Sensors & Actuators', 'System Commissioning'],
    impact: 'Reduced fault resolution time through structured diagnostics. Established repeatable calibration procedures and documentation adopted by the operations team.',
    icon: 'Bot',
    color: 'blue',
  },
  {
    id: 2,
    num: '04',
    title: 'Production System Troubleshooting',
    short: 'Systematic fault diagnosis across hardware, software, and electrical systems.',
    problem: 'Recurring electrical, hardware, and system-level integration faults were impacting production performance and line reliability.',
    role: 'Diagnosed and resolved hardware, software, and electrical issues. Performed root cause analysis on recurring failures. Developed corrective action plans and maintenance procedures.',
    areas: ['Root Cause Analysis', 'Hardware Debugging', 'System Integration', 'Corrective Actions', 'Technical Documentation'],
    impact: 'Identified recurring failure patterns and implemented corrective measures, measurably improving system uptime and reducing escalation frequency.',
    icon: 'Wrench',
    color: 'cyan',
  },
  {
    id: 3,
    num: '05',
    title: 'RF & Telecom System Optimization',
    short: 'Performance analysis and optimization of large-scale live telecom networks.',
    problem: 'Large-scale live telecom networks required ongoing RF diagnostics, coverage and capacity optimization, and field verification to maintain stable performance.',
    role: 'Performed RF diagnostics, performance analysis, site verification, and acceptance testing. Analyzed system performance data and implemented targeted solutions for coverage and capacity issues.',
    areas: ['RF Diagnostics', 'Performance Analysis', 'Site Verification', 'Coverage Optimization', 'Telecom Infrastructure'],
    impact: 'Maintained stable network performance across live production environments. Resolved coverage and capacity issues through systematic data-driven analysis.',
    icon: 'Radio',
    color: 'green',
  },
  {
    id: 4,
    num: '06',
    title: 'Electrical & Power System Field Work',
    short: 'Installation and commissioning of telecom and solar power infrastructure.',
    problem: 'Remote telecom sites required installation of power systems including solar panels, charge controllers, and battery backup infrastructure in challenging field conditions.',
    role: 'Installed, commissioned, and troubleshot telecom and power systems. Performed site surveys, cost estimation, and project documentation. Managed field teams and trained technicians on-site.',
    areas: ['Solar Power Systems', 'Telecom Infrastructure', 'Site Surveys', 'Field Commissioning', 'Technician Training'],
    impact: 'Successfully delivered multi-site installations on schedule. Prepared detailed project completion reports and trained local technician teams.',
    icon: 'Cpu',
    color: 'amber',
  },
  {
    id: 5,
    num: '07',
    title: 'Semiconductor & Microelectronics (Graduate Research)',
    short: 'Advanced fabrication processes studied through graduate MS EE coursework.',
    problem: 'Graduate-level coursework required deep engagement with semiconductor device fabrication — modeling thermal diffusion, oxidation, photolithography, and ion implantation processes.',
    role: 'Modeled and analyzed fabrication process parameters, simulated device behavior, and produced technical analysis reports on process tradeoffs and yield implications.',
    areas: ['Diffusion & Oxidation', 'Photolithography', 'Ion Implantation', 'VLSI Design', 'Device Fabrication', 'MATLAB'],
    impact: 'Developed foundational expertise in IC fabrication applicable to semiconductor equipment support, process engineering, and technical cross-functional collaboration.',
    icon: 'Microscope',
    color: 'purple',
  },
]

export const experience = [
  {
    role: 'Technology Support Manager / Automation Engineering',
    company: 'Greystone Data Technology Inc.',
    period: 'Feb 2023 – Present',
    current: true,
    bullets: [
      'Lead technical support and coordinate automation projects for high-throughput mobile device processing systems.',
      'Coordinate 5G RF test system integration, shield-box calibration, device qualification, validation, and operational handover.',
      'Support automated functional testing, cosmetic grading, and robotic device handling workflows.',
      'Coordinate engineering teams, suppliers, and operations stakeholders on deployment readiness, issue resolution, and documentation.',
      'Diagnose and resolve electrical, hardware, and system integration issues impacting production performance.',
      'Interpret system wiring, electrical layouts, and technical specifications to troubleshoot and validate system behavior.',
      'Work with engineering, suppliers, and operations teams to resolve system issues and improve reliability.',
      'Support installation, configuration, and calibration of automated systems and electrical components.',
      'Perform root cause analysis on recurring failures and implement corrective actions.',
      'Develop troubleshooting documentation, setup guides, and maintenance procedures.',
    ],
  },
  {
    role: 'Support Engineer / QA Analyst',
    company: 'Lyca Mobile USA – Dallas, TX',
    period: 'Jun 2022 – Feb 2023',
    current: false,
    bullets: [
      'Supported live production systems through end-to-end testing and validation.',
      'Performed sanity, regression, and functional testing for network deployments.',
      'Investigated production issues using system logs and test results.',
      'Collaborated with engineering and operations teams to stabilize services.',
      'Documented issues, resolutions, and testing procedures.',
    ],
  },
  {
    role: 'RF Engineer',
    company: 'Cellcom Pvt. Ltd. – Kathmandu',
    period: 'Oct 2018 – Feb 2022',
    current: false,
    bullets: [
      'Supported large-scale telecom systems in live production environments.',
      'Performed RF diagnostics, performance analysis, and system optimization.',
      'Conducted site verification, acceptance testing, and troubleshooting.',
      'Analyzed performance data to resolve coverage and capacity issues.',
      'Worked with field and operations teams to maintain stable system performance.',
    ],
  },
  {
    role: 'Telecom Engineer',
    company: 'Bageshwari Comm Pvt. Ltd. – Kathmandu',
    period: 'Jun 2014 – Jun 2016',
    current: false,
    bullets: [
      'Supported deployment and operation of telecom infrastructure.',
      'Diagnosed network and equipment issues in production environments.',
      'Coordinated with internal and external teams to resolve technical problems.',
      'Maintained operational and technical documentation.',
    ],
  },
  {
    role: 'Field Engineer',
    company: 'Everest Power & Telecom Solutions Pvt. Ltd. – Kathmandu',
    period: 'Apr 2012 – May 2014',
    current: false,
    bullets: [
      'Installed, commissioned, and troubleshot telecom and power systems.',
      'Performed site surveys, documentation, and cost estimation.',
      'Installed solar panels, charge controllers, and battery systems.',
      'Managed daily field activities and trained technicians.',
      'Prepared progress and project completion reports.',
    ],
  },
]

export const education = [
  {
    degree: 'Master of Science — Electrical Engineering',
    school: 'Ohio University',
    year: 'Completed Dec 2026',
    icon: '🎓',
    tags: ['Microelectronics', 'Semiconductor Fabrication', 'Electronic Navigation', 'Engineering Management', 'Signal Processing'],
    color: 'blue',
  },
  {
    degree: 'Master of Science — Electronics & Communication Engineering',
    school: 'Sharda University, India',
    year: 'Completed',
    icon: '🏛️',
    tags: ['Antenna Design', 'RF Systems', 'Wireless Communications', 'Signal Processing'],
    color: 'cyan',
  },
  {
    degree: 'Bachelor of Engineering — Electronics & Communication Engineering',
    school: 'Pokhara University, Nepal',
    year: 'Completed',
    icon: '📐',
    tags: ['Circuit Analysis', 'Electromagnetic Theory', 'Digital Systems', 'Communication Systems'],
    color: 'green',
  },
]

export const certifications = [
  { name: 'AWS Certification', icon: 'Cloud', status: 'completed', color: 'orange' },
  { name: 'CCNA Training', icon: 'Network', status: 'completed', color: 'blue' },
  { name: 'Ignition SCADA', icon: 'Monitor', status: 'in-progress', color: 'cyan' },
  { name: 'PMP', icon: 'ClipboardList', status: 'planned', color: 'purple' },
  { name: 'PLC / Industrial Automation', icon: 'Cpu', status: 'planned', color: 'green' },
  { name: 'Robotics & Automation', icon: 'Bot', status: 'planned', color: 'pink' },
]

export const publications = [
  {
    title: 'Axial Ratio Bandwidth Enhancement of CPW Fed Circularly Polarized Antenna for Broadband Applications',
    area: 'Circularly Polarized Antenna Design',
    tags: ['Antenna Design', 'RF', 'Broadband', 'CPW'],
  },
  {
    title: 'Design of CPW Fed Circularly Polarized Antenna for WLAN and ISM Band Applications',
    area: 'Wireless LAN & ISM Band RF Systems',
    tags: ['WLAN', 'ISM Band', 'Antenna', 'RF Systems'],
  },
  {
    title: 'Design of Compact UWB Rectangular Patch Antenna for WiMAX and WLAN Applications',
    area: 'Ultra-Wideband Antenna Systems',
    tags: ['UWB', 'WiMAX', 'WLAN', 'Patch Antenna'],
  },
]

import {
  Network, Camera, Hotel, Monitor, Server, Cable, ShieldCheck,
  Wifi, Printer, Database, Settings2
} from "lucide-react";

export const services = [
  {
    number: "01",
    title: "Network Engineering",
    icon: Network,
    summary: "Business network design, installation and troubleshooting.",
    details: [
      "LAN and WAN planning, configuration and troubleshooting.",
      "Structured cabling, patch panels, racks and network points.",
      "Switching, routing, VLANs, IP addressing and network segmentation.",
      "Wi-Fi access point placement, coverage planning and configuration.",
      "Firewall rules, VPN access and basic network security."
    ]
  },
  {
    number: "02",
    title: "CCTV & Surveillance",
    icon: Camera,
    summary: "Installation and support of camera and recording systems.",
    details: [
      "IP camera selection, mounting, configuration and testing.",
      "NVR and DVR installation, storage setup and recording checks.",
      "Remote viewing configuration for authorised users.",
      "Camera network troubleshooting and preventive maintenance.",
      "Access control system installation and configuration."
    ]
  },
  {
    number: "03",
    title: "Hotel PMS Management",
    icon: Hotel,
    summary: "Setup and support of hotel property management systems.",
    details: [
      "PMS installation, configuration and operational support.",
      "User accounts, roles, room setup and system settings.",
      "Support for front office and other hotel departments.",
      "System troubleshooting, updates and staff orientation.",
      "Experience with Djubo Hospitality, TT Hotel PMS, Smartlock Hotel System and Deluns lock management."
    ]
  },
  {
    number: "04",
    title: "POS Management",
    icon: Monitor,
    summary: "Point-of-sale deployment and support for hospitality and retail.",
    details: [
      "POS terminal installation, configuration and testing.",
      "Printer, cash drawer and peripheral setup.",
      "Network connectivity checks between POS terminals and printers.",
      "User setup, menu or operational configuration support.",
      "Experience with Sapaad POS, Opera and Oracle MICROS."
    ]
  },
  {
    number: "05",
    title: "Systems Administration",
    icon: Server,
    summary: "Day-to-day administration and maintenance of business IT systems.",
    details: [
      "User accounts, access permissions and workstation setup.",
      "Server and endpoint maintenance.",
      "Backup checks and basic recovery planning.",
      "Software installation, updates and fault diagnosis.",
      "Scheduled maintenance and ongoing technical support."
    ]
  }
];

export const skills = [
  { icon: Cable, title: "Structured cabling", description: "Cable routing, termination, labelling, patch panels and rack organisation." },
  { icon: Wifi, title: "Wireless networks", description: "Access point setup, Wi-Fi coverage and connectivity troubleshooting." },
  { icon: ShieldCheck, title: "Network security", description: "Firewall configuration, VPN access and sensible access controls." },
  { icon: Database, title: "Business systems", description: "PMS, POS, user accounts, system configuration and support." },
  { icon: Printer, title: "Peripheral support", description: "Thermal printers, workstation peripherals and device connectivity." },
  { icon: Settings2, title: "IT operations", description: "Maintenance, documentation, fault tracking and user assistance." }
];

export const projects = [
  {
    label: "HOSPITALITY · NAIROBI",
    title: "THE LUKE HOTEL NAIROBI",
    url: "https://thelukehotel.co.ke/",
    scope: "Hotel network and systems infrastructure",
    work: "Network infrastructure rebuild and support, deployment of 100 IP cameras, PMS and POS integration, POS connectivity stabilisation, printer setup, hardware troubleshooting and kiosk configuration.",
    outcome: "Improved infrastructure support for hotel operations, with connected business systems and CCTV coverage brought into a managed working environment."
  },
  {
    label: "RETAIL · MULTI-BRANCH",
    title: "POS rollout across four branches",
    scope: "Point-of-sale deployment",
    work: "POS rollout across four branches, including terminal configuration, network connectivity checks and setup of related peripherals.",
    outcome: "A consistent POS installation approach across all four locations, making day-to-day support easier to manage."
  }
];

export const processSteps = [
  { number: "01", title: "Site survey", description: "I visit or review the site, identify the current equipment and understand the business requirements." },
  { number: "02", title: "Design & quotation", description: "I recommend a practical setup, list the required equipment and provide a clear quotation before work begins." },
  { number: "03", title: "Installation & testing", description: "I install and configure the equipment, test the connections and confirm that the system works as expected." },
  { number: "04", title: "Support & maintenance", description: "I explain the setup to the relevant staff and provide troubleshooting, maintenance and follow-up support." }
];

export const technologyGroups = [
  { heading: "Networking", items: ["Cisco", "MikroTik", "Ubiquiti", "LAN / WAN", "Wi-Fi", "VPN"] },
  { heading: "CCTV", items: ["Hikvision", "Dahua", "IP cameras", "NVR / DVR"] },
  { heading: "Hospitality & retail", items: ["Sapaad POS", "Opera", "Oracle MICROS", "Djubo", "TT Hotel PMS", "Smartlock", "Deluns"] }
];
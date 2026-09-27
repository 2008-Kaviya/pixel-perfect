export const WHATSAPP_URL =
  "https://wa.me/919677322087?text=Hi%20Kaviyadharshini%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20internship%20or%20project%20opportunity%20with%20you.";

export const LINKEDIN_URL = "https://www.linkedin.com/in/kaviyadharshini-r-a0a961388";
export const EMAIL = "kaviyadharshini1408@gmail.com";
export const PHONE = "9677322087";

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const SKILLS = [
  { name: "Verilog", note: "Designing and simulating digital logic and basic hardware modules.", tag: "HDL" },
  { name: "Arduino", note: "Building and testing sensor-based hardware prototypes.", tag: "PROTOTYPING" },
  {
    name: "Embedded Systems",
    note: "Working with microcontrollers, sensors and hardware-software integration.",
    tag: "CORE",
  },
  { name: "C Programming", note: "Programming fundamentals and problem solving.", tag: "LANGUAGE" },
  { name: "Python", note: "Basic programming, data handling and project development.", tag: "LANGUAGE" },
  { name: "Git & GitHub", note: "Version control and project management.", tag: "TOOLS" },
  { name: "Microsoft Excel", note: "Data organization, analysis and visualization.", tag: "DATA" },
];

export const PROJECTS = [
  {
    index: "01",
    title: "Smart Energy Management System",
    kind: "Hardware Prototype",
    description:
      "A low-cost ESP32-based prototype designed to monitor room usage and reduce unnecessary electricity consumption using presence detection, environmental sensing and automated appliance control.",
    tech: ["ESP32", "PIR Sensor", "DHT22", "OLED", "Relay", "Embedded Systems"],
  },
  {
    index: "02",
    title: "Wildlife Alert & Protection System",
    kind: "Concept Prototype",
    description:
      "A hardware-based wildlife intrusion alert concept designed to detect movement near field or forest boundaries and provide timely alerts while reducing false triggers from environmental conditions.",
    tech: ["Sensors", "Microcontroller", "PIR", "Radar", "Alert System", "Embedded Systems"],
  },
  {
    index: "03",
    title: "AI-Based Crop Monitoring & Irrigation Advisory",
    kind: "Academic Project",
    description:
      "A technology project combining satellite-based agricultural data and machine learning concepts to identify crop conditions, detect moisture stress and provide irrigation recommendations through a digital dashboard.",
    tech: ["Python", "Machine Learning", "Satellite Data", "NDVI", "Agriculture", "Dashboard"],
  },
];

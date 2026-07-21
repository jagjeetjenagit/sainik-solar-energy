import {
  PlugZap,
  BatteryCharging,
  Blend,
  Droplets,
  Flame,
  Lightbulb,
  Fence,
  Home,
  Car,
  Battery,
  Zap,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  titleHi: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    slug: "on-grid-setup",
    title: "On Grid Setup",
    titleHi: "ऑन ग्रिड सेटअप",
    description:
      "Grid-connected rooftop solar with net metering — bijli bill zero karein and earn credit for extra units. Govt. subsidy available.",
    icon: PlugZap,
  },
  {
    slug: "off-grid-setup",
    title: "Off Grid Setup",
    titleHi: "ऑफ ग्रिड सेटअप",
    description:
      "Independent solar power with battery backup — perfect for areas with power cuts. 24×7 bijli, no grid needed.",
    icon: BatteryCharging,
  },
  {
    slug: "hybrid-setup",
    title: "Hybrid Setup",
    titleHi: "हाइब्रिड सेटअप",
    description:
      "Best of both worlds — grid connection plus battery backup. Savings by day, security by night.",
    icon: Blend,
  },
  {
    slug: "solar-water-pump",
    title: "Solar Water Pump",
    titleHi: "सोलर वाटर पंप",
    description:
      "Diesel ka kharcha khatam — solar pumps for farms and irrigation. PM-KUSUM subsidy support available.",
    icon: Droplets,
  },
  {
    slug: "solar-water-heater",
    title: "Solar Water Heater",
    titleHi: "सोलर वाटर हीटर",
    description:
      "Free garam paani, every morning. Durable solar water heating systems for homes, hostels and hotels.",
    icon: Flame,
  },
  {
    slug: "solar-street-lights",
    title: "Solar Street Lights",
    titleHi: "सोलर स्ट्रीट लाइट",
    description:
      "Automatic dusk-to-dawn street lighting for colonies, farms and factories — zero wiring, zero bill.",
    icon: Lightbulb,
  },
  {
    slug: "solar-fencing",
    title: "Solar Fencing",
    titleHi: "सोलर फेंसिंग",
    description:
      "Protect farms and property with solar-powered fencing — safe, effective and fully self-charging.",
    icon: Fence,
  },
  {
    slug: "solar-home-lighting",
    title: "Solar Home Lighting System",
    titleHi: "सोलर होम लाइटिंग",
    description:
      "Compact solar kits for lights, fans and mobile charging — reliable roshni for every ghar.",
    icon: Home,
  },
  {
    slug: "ev-charger",
    title: "EV Charger Installation",
    titleHi: "ईवी चार्जर इंस्टॉलेशन",
    description:
      "Future-ready EV charging points for homes and businesses — chargers with and without dedicated point.",
    icon: Car,
  },
  {
    slug: "battery-solutions",
    title: "Battery Solutions",
    titleHi: "बैटरी सॉल्यूशन",
    description:
      "High-performance solar batteries — sized correctly for your load, installed with proper safety.",
    icon: Battery,
  },
  {
    slug: "inverter-systems",
    title: "Inverter Systems",
    titleHi: "इन्वर्टर सिस्टम",
    description:
      "Branded solar inverters — on-grid, off-grid and hybrid — matched to your panels for maximum output.",
    icon: Zap,
  },
  {
    slug: "amc-maintenance",
    title: "AMC & Maintenance",
    titleHi: "एएमसी और मेंटेनेंस",
    description:
      "Annual maintenance contracts — panel cleaning, health checks and quick repairs. Sainik ka vaada: service hamesha.",
    icon: Wrench,
  },
];

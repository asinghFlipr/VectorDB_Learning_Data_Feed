import {
  IconUsers,
  IconBolt,
  IconShield,
  IconDeviceAnalytics,
  IconCloud,
  IconSettings,
} from "@tabler/icons-react";
import type { ReactNode } from "react";

export interface FeatureData {
  icon: ReactNode; // ✅ Correct type
  title: string;
  description: string;
}

export const featuresData: FeatureData[] = [
  {
    icon: <IconUsers size={22} />,
    title: "Team Collaboration",
    description:
      "Work seamlessly with your team members in real-time from anywhere.",
  },
  {
    icon: <IconBolt size={22} />,
    title: "Fast Performance",
    description:
      "Experience lightning-fast speed with optimized and scalable solutions.",
  },
  {
    icon: <IconShield size={22} />,
    title: "Secure Platform",
    description:
      "Your data is protected with enterprise-grade security and encryption.",
  },
  {
    icon: <IconDeviceAnalytics size={22} />,
    title: "Advanced Analytics",
    description:
      "Gain valuable insights with powerful analytics and reporting tools.",
  },
  {
    icon: <IconCloud size={22} />,
    title: "Cloud Integration",
    description:
      "Easily integrate with cloud services for better flexibility and growth.",
  },
  {
    icon: <IconSettings size={22} />,
    title: "Customizable Solutions",
    description:
      "Tailor features and workflows to match your unique business needs.",
  },
];
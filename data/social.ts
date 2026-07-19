import { personalInfo } from "@/data/personal";

export type SocialLink = {
  label: string;
  href: string;
  kind: "instagram" | "tiktok" | "email";
};

export const socialLinks: SocialLink[] = [
  {
    label: "Instagram",
    href: personalInfo.instagram,
    kind: "instagram",
  },
  {
    label: "TikTok",
    href: personalInfo.tiktok,
    kind: "tiktok",
  },
  {
    label: "Email",
    href: `mailto:${personalInfo.email}`,
    kind: "email",
  },
];

export const personalInfo = {
  name: "Nguyễn Khánh Hưng",
  shortName: "Hung Nguyen",
  roles: ["Backend Developer", "Emerging Fashion Model"],
  email: "khanhhungnguyen11102003@gmail.com",
  phone: "0326886928",
  location: "Vietnam",
  instagram: "https://www.instagram.com/khanh._.hungg/",
  tiktok: "https://www.tiktok.com/@khanhunzy",
  tagline: "Logic in code. Presence in frame.",
  statement: "Two worlds. One identity.",
  cvPath: "/documents/NguyenKhanhHung_BackendDeveloper_NET.pdf",
} as const;

export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://hungnguyen.pages.dev",
  title: "Nguyễn Khánh Hưng — Developer & Model",
  description:
    "Personal portfolio of Nguyễn Khánh Hưng, a Backend Developer and emerging fashion model based in Vietnam.",
} as const;

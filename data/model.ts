export const galleryCategories = [
  "All",
  "Editorial",
  "Lifestyle",
  "Commercial",
  "Portrait",
  "Digitals",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  width: number;
  height: number;
  position?: string;
};

export const modelContent = {
  eyebrow: "Model portfolio / 01",
  heading: "Presence beyond the frame.",
  description:
    "Emerging model based in Vietnam, open to editorial, lifestyle, commercial and creative collaborations.",
  galleryEyebrow: "Selected frames / 02",
  galleryHeading: "A study in presence.",
  collaborationEyebrow: "Collaboration / 03",
  collaborationHeading: "Open for collaboration.",
  collaborationBody:
    "Available for editorial, lookbook, lifestyle, commercial and creative test shoots.",
  statsEyebrow: "Profile / 04",
  statsHeading: "Current model details.",
  bookingEyebrow: "Booking / 05",
  bookingHeading: "Create the next frame.",
} as const;

export const galleryImages: GalleryImage[] = [
  {
    id: "denim-standing",
    src: "/images/model/real-05.webp",
    alt: "Nguyễn Khánh Hưng standing in a dark denim look inside a fitting room",
    category: "Editorial",
    caption: "Denim study / 01",
    width: 1604,
    height: 2200,
    position: "50% 42%",
  },
  {
    id: "record-room-seated",
    src: "/images/model/real-08.webp",
    alt: "Nguyễn Khánh Hưng seated in a dark denim outfit by a wall of records",
    category: "Lifestyle",
    caption: "Record room / 02",
    width: 1617,
    height: 2200,
    position: "50% 38%",
  },
  {
    id: "stair-editorial",
    src: "/images/model/real-11.webp",
    alt: "Nguyễn Khánh Hưng carrying an oversized leather bag beside a wooden staircase",
    category: "Commercial",
    caption: "Form and function / 03",
    width: 1800,
    height: 1383,
    position: "58% 42%",
  },
  {
    id: "denim-profile",
    src: "/images/model/real-15.webp",
    alt: "Profile portrait of Nguyễn Khánh Hưng in a dark denim jacket",
    category: "Portrait",
    caption: "Profile study / 04",
    width: 1643,
    height: 2200,
    position: "50% 30%",
  },
  {
    id: "mirror-full-length",
    src: "/images/model/real-03.webp",
    alt: "Full-length mirror portrait of Nguyễn Khánh Hưng in a coordinated denim look",
    category: "Digitals",
    caption: "Full-length digital / 05",
    width: 1688,
    height: 2200,
    position: "50% 42%",
  },
  {
    id: "lounge-editorial",
    src: "/images/model/real-14.webp",
    alt: "Nguyễn Khánh Hưng reclining in a green lounge chair in a dark denim look",
    category: "Editorial",
    caption: "After hours / 06",
    width: 1589,
    height: 2200,
    position: "50% 42%",
  },
  {
    id: "record-room-wide",
    src: "/images/model/real-01.webp",
    alt: "Nguyễn Khánh Hưng photographing a reflection in a record room",
    category: "Lifestyle",
    caption: "In reflection / 07",
    width: 1800,
    height: 1350,
    position: "43% 48%",
  },
  {
    id: "mirror-composition",
    src: "/images/model/real-16.webp",
    alt: "Nguyễn Khánh Hưng adjusting a denim jacket before a large mirror",
    category: "Commercial",
    caption: "Mirror composition / 08",
    width: 1650,
    height: 2200,
    position: "50% 40%",
  },
  {
    id: "back-profile",
    src: "/images/model/real-20.webp",
    alt: "Nguyễn Khánh Hưng showing the back silhouette of a dark denim look",
    category: "Digitals",
    caption: "Back profile / 09",
    width: 1635,
    height: 2200,
    position: "50% 44%",
  },
  {
    id: "stair-portrait",
    src: "/images/model/real-10.webp",
    alt: "Nguyễn Khánh Hưng posing with an oversized leather bag on a staircase",
    category: "Portrait",
    caption: "Stair study / 10",
    width: 1650,
    height: 2200,
    position: "50% 34%",
  },
];

export const modelStats = [
  { label: "Height", value: "Update soon" },
  { label: "Weight", value: "Update soon" },
  { label: "Chest", value: "Update soon" },
  { label: "Waist", value: "Update soon" },
  { label: "Hips", value: "Update soon" },
  { label: "Shoes", value: "Update soon" },
  { label: "Hair", value: "Update soon" },
  { label: "Eyes", value: "Update soon" },
  { label: "Location", value: "Vietnam" },
] as const;

export const collaborationInterests = [
  "Editorial shoots",
  "Lookbooks",
  "Fashion campaigns",
  "Lifestyle content",
  "Creative test shoots",
  "Photographer collaborations",
] as const;

export const modelExperience: readonly {
  title: string;
  description: string;
  year?: string;
}[] = [];

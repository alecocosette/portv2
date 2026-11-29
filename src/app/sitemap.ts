import type { MetadataRoute } from "next";

const base = "https://alejaimes.dev";
const img = (files: string[]) => files.map((f) => `${base}/${f}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${base}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      images: img(["thinkingale.jpg", "headshot.jpg", "alejaimes.jpg", "propcrop.jpg"]),
    },
    {
      url: `${base}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: img(["headshot.jpg", "alejandroJaimesTK.jpg", "bloomknightsale.webp", "alejaimes.jpg"]),
    },
    {
      url: `${base}/projects`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: img(["WINPROJL.jpg", "winBloomKnights.webp", "shellhacks1.webp", "workshopImage.jpg"]),
    },
    {
      url: `${base}/experience`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: img(["srealShow.webp", "thumbs.JPG", "mog.JPG"]),
    },
  ];
}

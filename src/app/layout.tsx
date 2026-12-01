import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alejandro Jaimes",
  
  description: "Software Engineer Intern at SREAL in the Institute for Simulation and Training, former BNY Software Engineer Intern, President of Graphics Programming Knights, UCF Computer Science student with a Robotics minor and a Venezuelan in Tech",
  keywords:[
    "Alejandro Jaimes",
    "Software Engineer",
    "Software Developer",
    "Software Engineer Intern",
    "C++",
    "Knight Hacks",
    "UCF",
    "Graphics Programming Knights",
    "Venezuela",
    "Machine Learning",
    "Computer Science",
    "Game Development",
    "Computer Vision",
    "Computer Graphics",
    "GPU Programming",
    "Outreach",
    "Unity",
    "BNY",
    "Robotics",
    "UCF Robotics",
    "ROS2",
    "SLAM",
    "NVIDIA Jetson",
    "Jetson Orin Nano",
    "Embedded Systems",
    "ESP32",
    "Arduino",
    "LiDAR",
    "Spatial Computing",
    "Extended Reality",
    "Augmented Reality",
    "Vision Language Models",
    "CUDA",
    "HIP",
    "ROCm",
    "PyTorch",
    "OpenCV",
    "OpenGL",
    "Python",
    "Azure",
    "AWS",
    "Terraform",
    "Knight Hacks IX",
  ],
  authors:[{
    name: "Alejandro Jaimes"
  }],
  creator: "Alejandro Jaimes",
  publisher: "Alejandro Jaimes",
  icons: {
        icon: "/favicon.ico",
        shortcut: "/favicon.ico",
        apple: "/favicon.ico",
  },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://alejaimes.dev",
        title: "Alejandro Jaimes",
        description:
            "Software Engineer Intern at SREAL in the Institute for Simulation and Training, former BNY Software Engineer Intern, President of Graphics Programming Knights, UCF Computer Science student with a Robotics minor and a Venezuelan in Tech",
        siteName: "Alejandro Jaimes",
        images: [
             {url: "https://alejaimes.dev/thinkingale.jpg", width: 800, height: 600, alt: "Alejandro Jaimes" },
            
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Alejandro Jaimes",
        description: "            Software Engineer Intern at SREAL in the Institute for Simulation and Training, former BNY Software Engineer Intern, President of Graphics Programming Knights, UCF Computer Science student with a Robotics minor and a Venezuelan in Tech",
        images: ["https://alejaimes.dev/thinkingale.webp"],
    },
  
};
export const viewport = {
  width: 'device-width',
  initialScale: 1,

};

const base = "https://alejaimes.dev";
const personImages = [
  { file: "thinkingale.jpg", caption: "Alejandro Jaimes" },
  { file: "headshot.jpg", caption: "Alejandro Jaimes headshot" },
  { file: "alejaimes.jpg", caption: "Alejandro Jaimes" },
  { file: "propcrop.jpg", caption: "Alejandro Jaimes, Software Engineer" },
  { file: "alejandroJaimesTK.jpg", caption: "Alejandro Jaimes alongside TK at Knight Hacks" },
  { file: "srealShow.webp", caption: "Alejandro Jaimes at SREAL, Institute for Simulation and Training" },
  { file: "shellhacks1.webp", caption: "Alejandro Jaimes at Shell Hacks 2025" },
  { file: "WINPROJL.jpg", caption: "Alejandro Jaimes winning 2nd place at Project Launch 2026" },
  { file: "winBloomKnights.webp", caption: "Alejandro Jaimes winning 3rd place at Bloom Knights" },
  { file: "bloomknightsale.webp", caption: "Alejandro Jaimes at Bloom Knights" },
  { file: "workshopImage.jpg", caption: "Alejandro Jaimes presenting the GPK Math Workshop" },
  { file: "thumbs.JPG", caption: "Alejandro Jaimes giving a thumbs up" },
  { file: "mog.JPG", caption: "Alejandro Jaimes" },
].map(({ file, caption }) => ({
  "@type": "ImageObject",
  "url": `${base}/${file}`,
  "contentUrl": `${base}/${file}`,
  "caption": caption,
  "creator": { "@id": `${base}/#person` },
  "creditText": "Alejandro Jaimes",
  "copyrightNotice": "© Alejandro Jaimes. All rights reserved.",
  "license": `${base}/license`,
  "acquireLicensePage": `${base}/license`,
}));

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://alejaimes.dev/#person",
      "name": "Alejandro Jaimes",
      "url": "https://alejaimes.dev",
      "image": personImages,
      "jobTitle": "Software Engineer Intern",
      "worksFor": {
        "@type": "Organization",
        "name": "Institute for Simulation and Training",
        "department": {
          "@type": "Organization",
          "name": "SREAL"
        },
        "parentOrganization": {
          "@type": "CollegeOrUniversity",
          "name": "University of Central Florida"
        }
      },
      "alumniOf": {
        "@type": "CollegeOrUniversity",
        "name": "University of Central Florida"
      },
      "nationality": "Venezuelan",
      "knowsAbout": [
        "Software Engineering",
        "Robotics",
        "ROS2",
        "SLAM",
        "Embedded Systems",
        "NVIDIA Jetson",
        "ESP32",
        "Arduino",
        "LiDAR",
        "Computer Vision",
        "Vision Language Models",
        "Machine Learning",
        "PyTorch",
        "OpenCV",
        "MediaPipe",
        "Spatial Computing",
        "Extended Reality",
        "Augmented Reality",
        "Computer Graphics",
        "GPU Programming",
        "CUDA",
        "HIP",
        "ROCm",
        "OpenGL",
        "Game Development",
        "Unity",
        "Unreal Engine",
        "C",
        "C++",
        "Python",
        "Java",
        "C#",
        "TypeScript",
        "Assembly",
        "Cloud Infrastructure",
        "Azure",
        "AWS",
        "Terraform",
        "Docker",
        "Firebase",
        "Linux"
      ],
      "sameAs": [
        "https://www.github.com/alecocosette",
        "https://www.linkedin.com/in/alejaimes/"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://alejaimes.dev/#website",
      "url": "https://alejaimes.dev",
      "name": "Alejandro Jaimes",
      "publisher": { "@id": "https://alejaimes.dev/#person" }
    },
    {
      "@type": "SiteNavigationElement",
      "name": "Home",
      "url": "https://alejaimes.dev/"
    },
    {
      "@type": "SiteNavigationElement",
      "name": "Projects",
      "url": "https://alejaimes.dev/projects"
    },
    {
      "@type": "SiteNavigationElement",
      "name": "Experience",
      "url": "https://alejaimes.dev/experience"
    },
    {
      "@type": "SiteNavigationElement",
      "name": "About",
      "url": "https://alejaimes.dev/about"
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning={true}
        className={`${geistSans.variable} ${geistMono.variable} antialiased `}
      >
        {children}
      </body>
    </html>
  );
}

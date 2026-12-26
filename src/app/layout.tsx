import type { Metadata, Viewport } from "next";
import "@fontsource/anuphan/400.css";
import "@fontsource/anuphan/600.css";
import "@fontsource/trirong/600.css";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { UiProvider } from "@/components/Ui";

export const metadata: Metadata = {
  title: { default: "BLURB", template: "%s | BLURB" },
  description: "บันทึกสิ่งที่อ่าน แล้วเจอเล่มต่อไปจากคนที่คุณไว้ใจ",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F3F8" },
    { media: "(prefers-color-scheme: dark)", color: "#1E142A" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body>
        <UiProvider>
          <Nav />
          <main>{children}</main>
        </UiProvider>
      </body>
    </html>
  );
}

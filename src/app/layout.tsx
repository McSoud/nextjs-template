import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { ModalId } from "@/types/_utils";
import { UI_OPTIONS } from "@mcsoud/react-ui";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_SITE_NAME ?? "Next Template",
};

UI_OPTIONS.laravelDisplay = {
  loading: <p>Loading...</p>,
  error: <p>Oops</p>,
  errorToast: "Error yow",
};

declare module "@mcsoud/react-ui" {
  interface ModalsRegistration {
    modals: ModalId;
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={geist.className}>{children}</body>
    </html>
  );
}

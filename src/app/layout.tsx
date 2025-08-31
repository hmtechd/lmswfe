import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/assets/styles/globals.css";
import { LayoutProps } from "@/types";
import { NEXT_APP_DESCRIPTION, NEXT_APP_NAME, SERVER_URL } from "@/libs/constants";
import AppMain from "@/components/shared/main";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: `%s || ${NEXT_APP_NAME}`,
    default: NEXT_APP_NAME
  },
  description: NEXT_APP_DESCRIPTION,
  metadataBase: new URL(SERVER_URL)
};

export default function RootLayout({
  children,
}: Readonly<LayoutProps>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppMain>
          {children}
        </AppMain>
      </body>
    </html>
  );
}

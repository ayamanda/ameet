import { Analytics } from '@vercel/analytics/react';
import { ReactNode } from "react";
import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Inter } from "next/font/google";

import "@stream-io/video-react-sdk/dist/css/styles.css";
import "stream-chat-react/dist/css/v2/index.css";
import "react-datepicker/dist/react-datepicker.css";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ameet",
  description: "Video calling App",
  icons: {
    icon: "/icons/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <ClerkProvider
        appearance={{
          layout: {
            socialButtonsVariant: "iconButton",
            logoImageUrl: "/icons/ameet-logo.svg",
          },
          variables: {
            colorText: "#fff",
            colorPrimary: "#10b981",
            colorBackground: "#020617",
            colorInputBackground: "#0f172a",
            colorInputText: "#fff",
            colorTextSecondary: "#94a3b8",
          },
        }}
      >
        <body className={`${inter.className} bg-slate-950`}>
          {children}
          <Toaster />
          <Analytics />
        </body>
      </ClerkProvider>
    </html>
  );
}

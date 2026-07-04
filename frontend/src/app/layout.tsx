import type { Metadata } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import AppProviders from "@/providers/AppProviders";

export const metadata: Metadata = {
  title: "Rick & Morty CRM",
  description: "CRM-style dashboard for Rick and Morty characters",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        style={{
          margin: 0,
          minHeight: "100vh",
          background: `
            radial-gradient(circle at 16% 10%, rgba(255,255,255,0.20), transparent 24%),
            radial-gradient(circle at 82% 78%, rgba(255,255,255,0.13), transparent 26%),
            radial-gradient(circle at 45% 45%, rgba(100,116,139,0.20), transparent 32%),
            linear-gradient(135deg, #151922 0%, #2b2f36 42%, #0b0d12 100%)
          `,
          backgroundAttachment: "fixed",
        }}
      >
        <AppRouterCacheProvider>
          <AppProviders>{children}</AppProviders>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}

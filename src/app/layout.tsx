import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";
import { TaskStoreProvider } from "@/store/task-store";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dashboard — SatyaVikrama",
  description: "Business operations dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="h-full">
        <TaskStoreProvider>
          <div className="flex h-full">
            {/* Sidebar */}
            <Sidebar />

            {/* Main area */}
            <div className="flex flex-1 flex-col min-h-screen">
              <TopBar />
              <main className="flex-1 overflow-y-auto bg-zinc-950 px-6 py-6 lg:px-8">
                {children}
              </main>
            </div>
          </div>
        </TaskStoreProvider>
      </body>
    </html>
  );
}

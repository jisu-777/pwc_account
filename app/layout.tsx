import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/layout/sidebar";
import MainHeader from "@/components/layout/header";
import Providers from "@/frontend/config/providers";
import SidebarToggleButton from "@/components/layout/sidebar-toggle-button";
import MainContent from "@/components/layout/main-content";

export const metadata: Metadata = {
  title: "Accountability System",
  description: "Responsibility management system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        {/* Pretendard 폰트 CDN 로드 */}
        <link
          rel="stylesheet"
          as="style"
          crossOrigin=""
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>

      <body className="antialiased">
        <Providers>
        <MainHeader />
        
        <div className="flex relative h-[calc(100vh-60px)]">
          <Sidebar />
          <MainContent>
            {children}
          </MainContent>
        </div>
        </Providers>

      </body>
    </html>
  );
}

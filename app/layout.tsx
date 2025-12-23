import "./globals.css";
import { ReactNode } from "react";
import { Inter } from "next/font/google";
import type { Metadata } from "next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ChefCall - Restaurant Calling Agent",
  description:
    "Automate reservation calls, inbound inquiries, and menu guidance with an AI-powered calling agent built for restaurants."
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  const year = new Date().getFullYear();

  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="app-shell">
          <header className="app-header">
            <div className="brand">
              <span className="brand-icon">🍽️</span>
              <span>ChefCall</span>
            </div>
            <nav className="app-nav">
              <a href="#overview">Overview</a>
              <a href="#call-workflows">Call Workflows</a>
              <a href="#training">Agent Training</a>
              <a href="#integrations">Integrations</a>
              <a href="#live-simulation">Live Simulation</a>
            </nav>
          </header>
          <main>{children}</main>
          <footer className="app-footer">
            <p>ChefCall © {year} · Automate hospitality, keep the human touch.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}

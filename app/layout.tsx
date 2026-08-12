import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "./context/AuthContext";
import AppWrapper from "./components/AppWrapper";

export const metadata: Metadata = {
  title: "BFS CRM — Conversational CRM for Business Brokerage",
  description: "Unified inbox, AI-assisted broker workflows, and lead pipeline for businessesforsale.ae",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <AppWrapper>{children}</AppWrapper>
        </AuthProvider>
      </body>
    </html>
  );
}

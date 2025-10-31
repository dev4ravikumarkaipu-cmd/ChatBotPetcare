import ThemeRegistry from "@/theme/ThemeRegistry";
import "./globals.css";

import type { ReactNode } from "react";

export const metadata = {
  title: "PetCare Chat",
  description: "PetCare Chatbot — care, feeding, reminders, vets"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}

import "./globals.css";
import Navbar from "@/components/layout/Navbar";

export const metadata = {
  title: "Skinstric AI",
  description: "Discover your skincare journey.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
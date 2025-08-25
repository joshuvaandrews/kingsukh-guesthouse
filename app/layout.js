import "./globals.css";

export const metadata = {
  title: "Kingsukh Guest House",
  description: "Guest house booking website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

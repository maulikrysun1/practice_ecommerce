
import "./globals.css";

export const metadata = {
  title: "MyShop | Online Shopping",
  description: "Discover quality products at great prices.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

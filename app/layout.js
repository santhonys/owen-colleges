import "./globals.css";

export const metadata = {
  title: "Owen College Tracker",
  description: "A warm, lightweight college clubhouse for Owen's search."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

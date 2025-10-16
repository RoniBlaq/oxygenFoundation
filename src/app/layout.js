import ClientLayout from './ClientLayout';
import "./globals.css";

export const metadata = {
  title: "Oxygen Foundation",
  description: "The Lord's work is the good work",
};

export default function RootLayout({ children }) {

  return (
    <html lang="en">
      <body>
       <ClientLayout> {children}</ClientLayout>
      </body>
    </html>
  );
}

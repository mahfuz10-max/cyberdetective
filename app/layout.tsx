import "@fontsource-variable/manrope";
import "@fontsource-variable/noto-sans-bengali";
import "./globals.css";
import { cookies } from "next/headers";
export const metadata = {
  title: "CyberDetective — Every Click Leaves a Clue.",
  description:
    "Investigate fictional cybercrime cases and learn practical digital safety in English and Bengali.",
};
export default async function Root({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={(await cookies()).get("lang")?.value === "bn" ? "bn" : "en"}>
      <body>{children}</body>
    </html>
  );
}

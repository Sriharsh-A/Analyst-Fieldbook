import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "Analyst Fieldbook",
 description: "Your project-first data analyst preparation workspace.",
 icons: {icon:"/favicon.svg"}
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) {
 return <html lang="en"><body>{children}</body></html>;
}

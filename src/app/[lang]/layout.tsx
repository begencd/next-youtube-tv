import { Inter } from "next/font/google";
import "../globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import { getApks } from "@/lib/api";
import { PAGE, PAGE_SIZE } from "@/lib/constant";
import { ApkType } from "@/types/ResponseTypes";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata = {
  title: "Alemtv",
  description: "Alemtv",
  icons: {
    icon: "/favicon.ico",
  },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();
  const apks = await getApks({ page: PAGE, page_size: PAGE_SIZE });
  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <Header apks={apks?.results as ApkType[]} />
            <main className="pt-16 h-full w-full min-h-full">{children}</main>
            <Footer />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

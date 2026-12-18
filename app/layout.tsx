import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import * as stylex from "@stylexjs/stylex";
import "./globals.css";

const styles = stylex.create({
  html: { height: "100%" },
  body: {
    minHeight: "100%",
    backgroundColor: "#f8fafc",
    color: "#0f172a",
    WebkitFontSmoothing: "antialiased",
    MozOsxFontSmoothing: "grayscale",
  },
});

export const metadata: Metadata = {
  title: "カオスゼロナイトメア 挑戦課題チェッカー",
  description: "シーズン課題の達成状況を保存できる攻略補助サイト",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale} {...stylex.props(styles.html)}>
      <body {...stylex.props(styles.body)}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}

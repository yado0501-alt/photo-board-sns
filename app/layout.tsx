import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "画像掲示板SNS",
  description: "画像をタイトル・概要とともに投稿し、スレッド形式でコメントできる掲示板",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <header className="site-header">
          <div className="inner">
            <Link href="/">
              <h1>📋 画像掲示板</h1>
            </Link>
            <Link href="/posts/new" className="btn">
              投稿する
            </Link>
          </div>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}

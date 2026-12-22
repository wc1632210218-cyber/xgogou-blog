import { Html, Head, Main, NextScript } from "next/document";
export default function Document() {
  return (
    <Html lang="zh-CN">
      <Head />
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.classList.toggle('dark',localStorage.theme==='dark')}catch{}",
          }}
        />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

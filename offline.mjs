import { build } from "esbuild";
import fs from "node:fs";
import { posts } from "./content.mjs";
const list = posts();
const files = new Set([
  "cat.svg",
  "coffee.webp",
  "4.webp",
  ...list.map((p) => p.cover),
]);
const mime = {
  svg: "svg+xml",
  jpg: "jpeg",
  jpeg: "jpeg",
  webp: "webp",
  png: "png",
  gif: "gif",
};
const assets = Object.fromEntries(
  Array.from(files, (f) => [
    f,
    "data:image/" +
      mime[f.split(".").pop()] +
      ";base64," +
      fs.readFileSync("public/" + f).toString("base64"),
  ]),
);
const result = await build({
  stdin: {
    contents: `
 import React from 'react'
 import {createRoot} from 'react-dom/client'
 import Site,{pageTitle} from './Site'
 const root=createRoot(document.getElementById('root'))
 const list=${JSON.stringify(list)},assets=${JSON.stringify(assets)}
 function render(){
 const path=location.hash.slice(2)||'blog'
 document.title=pageTitle({path,list})
 root.render(<Site key={path} path={path} list={list} assets={assets}/>)
 window.scrollTo(0,0)
 }
 try{document.documentElement.classList.toggle('dark',localStorage.theme==='dark')}catch{}
 window.addEventListener('hashchange',render)
 render()
 `,
    resolveDir: process.cwd(),
    loader: "tsx",
  },
  define: { "process.env.NODE_ENV": '"production"' },
  bundle: true,
  minify: true,
  write: false,
});
fs.writeFileSync(
  "blog.html",
  `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="${assets["cat.svg"]}"><title>博客</title><style>${fs.readFileSync("style.css", "utf8")}</style></head><body><div id="root"></div><script>${result.outputFiles[0].text.replace(/<\/script/gi, "<\\/script")}</script></body></html>`,
);

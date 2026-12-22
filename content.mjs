import fs from "node:fs";
import { parse } from "yaml";
import { marked } from "marked";

export function posts() {
  return fs
    .readdirSync("posts")
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const slug = file.slice(0, -3);
      const match = fs
        .readFileSync("posts/" + file, "utf8")
        .match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
      if (!match || !/^[a-z0-9-]+$/.test(slug))
        throw Error("请检查文件名和文章头部 " + file);
      const [, header, body] = match,
        meta = parse(header);
      const { title, date, category, summary, cover } = meta;
      if (
        !title ||
        !category ||
        !summary ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        !fs.existsSync("public/" + cover)
      )
        throw Error("请检查文章信息或封面 " + file);
      const minutes = Math.max(
        1,
        Math.ceil(body.replace(/\s/g, "").length / 260),
      );
      return {
        slug,
        title,
        date,
        category,
        summary,
        cover,
        minutes,
        html: marked.parse(body),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  Moon,
  Sun,
  Menu,
  X,
  Archive,
  CalendarDays,
  Clock3,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Printer,
} from "lucide-react";
import profile from "./profile.json";
type Post = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  minutes: number;
  html: string;
  cover: string;
};
export type Props = {
  path: string;
  list: Post[];
  assets?: Record<string, string>;
};
const nav = {
  home: "首页",
  blog: "博客",
  notes: "随笔",
  resume: "简历",
  about: "关于",
  archive: "文章归档",
};
export function pageTitle({ path, list }: Props) {
  return (
    (list.find((p) => "blog/" + p.slug === path)?.title ||
      nav[path as keyof typeof nav] ||
      "博客") +
    " · " +
    profile.site
  );
}
const dateCN = (s: string) =>
  s.replace(
    /-(\d+)-(\d+)/,
    (_, m, d) => "年" + Number(m) + "月" + Number(d) + "日",
  );
function Meta({ p }: { p: Post }) {
  return (
    <div className="meta">
      <time dateTime={p.date}>
        <CalendarDays />
        {dateCN(p.date)}
      </time>
      <span>
        <Clock3 />
        {p.minutes} 分钟阅读
      </span>
      <small data-tag={p.category}>{p.category}</small>
    </div>
  );
}
export default function Site({ path, list, assets }: Props) {
  const [menu, setMenu] = useState(false),
    [query, setQuery] = useState(""),
    [category, setCategory] = useState("全部");
  const dialog = useRef<HTMLDialogElement>(null);
  const base = assets ? "" : (process.env.NEXT_PUBLIC_BASE_PATH || "");
  const url = (route: string) => (assets ? "#/" + route : base + "/" + route + "/");
  const img = (file: string) => assets?.[file] || base + "/" + file;
  const article = list.find((p) => "blog/" + p.slug === path);
  const active = article || path === "archive" ? "blog" : path;
  const cats = ["全部", ...new Set(list.map((p) => p.category))];
  const filtered = list.filter(
    (p) => category === "全部" || p.category === category,
  );
  const results = list.filter((p) =>
    [p.title, p.category, p.summary, p.html.replace(/<[^>]*>/g, "")]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  function search() {
    setMenu(false);
    setQuery("");
    dialog.current?.showModal();
    dialog.current?.querySelector("input")?.focus();
  }
  useEffect(() => {
    function keyboard(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        search();
      }
      if (e.key === "Escape") setMenu(false);
    }
    window.addEventListener("keydown", keyboard);
    return () => window.removeEventListener("keydown", keyboard);
  }, []);
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.theme = dark ? "dark" : "light";
    } catch {}
  }
  const cards = (posts: Post[]) =>
    posts.map((p) => (
      <a className="post" href={url("blog/" + p.slug)} key={p.slug}>
        <div>
          <h2>{p.title}</h2>
          <p>{p.summary}</p>
          <Meta p={p} />
        </div>
        <img src={img(p.cover)} alt="" />
      </a>
    ));
  const cat = (
    <img
      className="heroArt"
      src={img("coffee.webp")}
      alt="趴在书上打盹的猫和一杯热咖啡"
    />
  );
  const contact = (
    <div className="links">
      {profile.email && <a href={"mailto:" + profile.email}>{profile.email}</a>}
      {profile.github && <a href={profile.github}>GitHub ↗</a>}
    </div>
  );
  return (
    <>
      <header>
        <div className="bar">
          <a className="brand" href={url("home")}>
            <img src={img("cat.svg")} alt="" />
            {profile.site}
          </a>
          <nav className={menu ? "open" : ""}>
            {Object.entries(nav)
              .slice(0, 5)
              .map(([key, label]) => (
                <a
                  href={url(key)}
                  key={key}
                  onClick={() => setMenu(false)}
                  aria-current={active === key ? "page" : undefined}
                >
                  {label}
                </a>
              ))}
          </nav>
          <div className="actions">
            <button
              aria-label="搜索文章"
              title="搜索文章 (Ctrl / ⌘ K)"
              onClick={search}
            >
              <Search />
            </button>
            <button aria-label="切换深浅色" onClick={toggle}>
              <Moon className="moon" />
              <Sun className="sun" />
            </button>
            <button
              className="hamburger"
              aria-label="导航菜单"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main>
        {path === "blog" && (
          <>
            <div className="hero">
              <div>
                <h1>
                  博客
                  <i />
                </h1>
                <p>{profile.tagline}</p>
              </div>
              {cat}
            </div>
            <div className="tools">
              <div className="filters">
                {cats.map((c) => (
                  <button
                    key={c}
                    aria-pressed={category === c}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <a aria-label="归档" href={url("archive")}>
                <Archive />
                <span>归档</span>
              </a>
            </div>
            {cards(filtered)}
          </>
        )}
        {path === "home" && (
          <>
            <div className="hero">
              <div>
                <h1>
                  你好，我是{profile.name}
                  <i />
                </h1>
                <p>{profile.role}</p>
              </div>
              {cat}
            </div>
            <p className="intro">{profile.bio}</p>
            <div className="tools">
              <h2>最近文章</h2>
              <a href={url("blog")}>
                全部文章
                <ArrowRight />
              </a>
            </div>
            {cards(list.slice(0, 3))}
          </>
        )}
        {path === "notes" && (
          <>
            <div className="hero">
              <div>
                <h1>
                  随笔
                  <i />
                </h1>
                <p>一些日常片段，和路上的风景。</p>
              </div>
              {cat}
            </div>
            <section>
              {cards(list.filter((p) => p.category === "生活随笔"))}
            </section>
          </>
        )}
        {article && (
          <article>
            <a className="back" href={url("blog")}>
              <ArrowLeft />
              全部文章
            </a>
            <h1>{article.title}</h1>
            <Meta p={article} />
            <img className="cover" src={img(article.cover)} alt="" />
            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: article.html }}
            />
            {list.length > 1 && (
              <a
                className="next"
                href={url(
                  "blog/" +
                    list[(list.indexOf(article) + 1) % list.length].slug,
                )}
              >
                继续阅读 ·{" "}
                {list[(list.indexOf(article) + 1) % list.length].title}{" "}
                <ArrowRight />
              </a>
            )}
          </article>
        )}
        {path === "archive" && (
          <article>
            <a className="back" href={url("blog")}>
              <ArrowLeft />
              全部文章
            </a>
            <h1>
              文章归档
              <i />
            </h1>
            {Array.from(new Set(list.map((p) => p.date.slice(0, 4)))).map(
              (y) => (
                <div key={y}>
                  <h2>{y}</h2>
                  {list
                    .filter((p) => p.date.startsWith(y))
                    .map((p) => (
                      <a
                        key={p.slug}
                        className="line"
                        href={url("blog/" + p.slug)}
                      >
                        <time>{p.date.slice(5)}</time>
                        {p.title}
                      </a>
                    ))}
                </div>
              ),
            )}
          </article>
        )}
        {path === "about" && (
          <article>
            <h1>
              关于我
              <i />
            </h1>
            <img
              className="cover"
              src={img("4.webp")}
              alt="绿树掩映下的乡间小路"
            />
            <div className="prose">
              <h2>你好，我是{profile.name}。</h2>
              <p>{profile.bio}</p>
              <h2>最近在做</h2>
              <p>{profile.now}</p>
              {contact}
              <a className="next" href={url("resume")}>
                查看简历
                <ArrowRight />
              </a>
            </div>
          </article>
        )}
        {path === "resume" && (
          <article className="prose resume">
            <button className="back" onClick={() => window.print()}>
              <Printer />
              打印简历
            </button>
            <h1>
              {profile.name}
              <i />
            </h1>
            <p>{profile.role}</p>
            {contact}
            <h2>技术栈</h2>
            <p>{profile.skills.join("  ·  ")}</p>
            <h2>工作经历</h2>
            {profile.experience.map(([date, title, desc]) => (
              <div key={title}>
                <h3>{title}</h3>
                <time>{date}</time>
                <p>{desc}</p>
              </div>
            ))}
            <h2>个人项目</h2>
            {profile.projects.map(([title, desc]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </article>
        )}
      </main>
      <footer>
        © {new Date().getFullYear()} {profile.site}
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          回到顶部 <ArrowUp />
        </button>
      </footer>
      <dialog
        ref={dialog}
        aria-label="搜索文章"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="input">
          <Search />
          <input
            type="search"
            aria-label="搜索关键词"
            placeholder="搜索标题、分类或正文…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.nativeEvent.isComposing &&
                results.length
              )
                location.href = url("blog/" + results[0].slug);
            }}
          />
          <button aria-label="关闭" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <div className="results">
          {results.map((p) => (
            <a
              key={p.slug}
              className="line"
              href={url("blog/" + p.slug)}
              onClick={() => dialog.current?.close()}
            >
              {p.title}
              <ArrowRight />
            </a>
          ))}
          {!results.length && <p>没有找到相关文章，试试其他关键词。</p>}
        </div>
      </dialog>
    </>
  );
}

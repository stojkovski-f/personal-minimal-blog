import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { routing, type Locale } from "@/i18n/routing";

export type PostBlock = { type: "p" | "h2" | "h3" | "quote"; text: string };

export type Post = {
  slug: string;
  date: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  body: Record<Locale, PostBlock[]>;
};

const postsDirectory = path.join(process.cwd(), "src/content/posts");

function readFrontmatter(source: string) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    throw new Error("A post is missing front matter.");
  }

  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    const key = line.slice(0, separator).trim();
    const raw = line.slice(separator + 1).trim();
    meta[key] = raw.startsWith('"') ? (JSON.parse(raw) as string) : raw;
  }

  return { meta, body: match[2] };
}

function readBlocks(markdown: string): PostBlock[] {
  return markdown
    .trim()
    .split(/\r?\n(?:\r?\n)+/)
    .filter((chunk) => chunk.trim())
    .map((chunk) => {
      const lines = chunk
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
      if (lines.every((line) => line.startsWith(">"))) {
        return {
          type: "quote",
          text: lines
            .map((line) => line.replace(/^>\s?/, ""))
            .join(" ")
            .trim(),
        };
      }
      const text = lines.join(" ");
      if (text.startsWith("### ")) {
        return { type: "h3", text: text.slice(4).trim() };
      }
      if (text.startsWith("## ")) {
        return { type: "h2", text: text.slice(3).trim() };
      }
      return { type: "p", text };
    });
}

function loadPosts(): Post[] {
  const bySlug = new Map<
    string,
    Partial<
      Record<
        Locale,
        { date: string; title: string; summary: string; blocks: PostBlock[] }
      >
    >
  >();

  for (const file of readdirSync(postsDirectory)) {
    const match = file.match(/^(.+)\.(en|sv)\.md$/);
    if (!match) continue;

    const slug = match[1];
    const locale = match[2] as Locale;
    const source = readFileSync(path.join(postsDirectory, file), "utf8");
    const { meta, body } = readFrontmatter(source);
    const entry = bySlug.get(slug) ?? {};
    entry[locale] = {
      date: meta.date,
      title: meta.title,
      summary: meta.summary,
      blocks: readBlocks(body),
    };
    bySlug.set(slug, entry);
  }

  return [...bySlug.entries()].map(([slug, locales]) => {
    for (const locale of routing.locales) {
      if (!locales[locale]) {
        throw new Error(`Post "${slug}" is missing ${slug}.${locale}.md.`);
      }
    }

    const english = locales.en!;
    const swedish = locales.sv!;

    return {
      slug,
      date: english.date,
      title: { en: english.title, sv: swedish.title },
      summary: { en: english.summary, sv: swedish.summary },
      body: { en: english.blocks, sv: swedish.blocks },
    };
  });
}

export function getPosts() {
  return loadPosts().sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string) {
  return getPosts().find((post) => post.slug === slug);
}

export function postExcerpt(post: Post, locale: Locale) {
  return post.body[locale].find((block) => block.type === "p")?.text ?? "";
}

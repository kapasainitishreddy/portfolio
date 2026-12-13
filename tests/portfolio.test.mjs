import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = (path) => fs.readFileSync(path, "utf8");

test("portfolio has no personal-photo assets or references", () => {
  assert.equal(fs.existsSync("public/profile.webp"), false);
  const source = [
    read("src/app/page.tsx"),
    read("src/app/layout.tsx"),
    read("src/components/portfolio/EditorialPortfolio.tsx"),
    read("src/components/portfolio/HiringPortfolio.tsx"),
    read("src/components/portfolio/PortfolioV4.tsx"),
  ].join("\n");
  assert.doesNotMatch(source, /portrait|profile\.webp|headshot|avatar/i);
});

test("static homepage and retro edition use their own recruiter layouts", () => {
  const page = read("src/app/page.tsx");
  const retro = read("src/app/retro/page.tsx");
  const editorial = read("src/components/portfolio/EditorialPortfolio.tsx");
  const hiring = read("src/components/portfolio/HiringPortfolio.tsx");
  const portfolio = read("src/components/portfolio/PortfolioV4.tsx");
  const css = read("src/app/portfolio-v4.css");

  assert.match(page, /EditorialPortfolio/);
  assert.match(retro, /PortfolioV4/);
  assert.match(editorial, /withBasePath\("\/retro\/"\)/);
  assert.match(portfolio, /withBasePath\("\/"\)/);
  assert.match(hiring, /withBasePath\(site\.resumeUrl\)/);
  assert.match(editorial, /<HiringPortfolio>/);
  assert.match(hiring, /Add to cart/);
  assert.match(editorial, /<EditorialCaseStudy /);
  assert.doesNotMatch(page, /PortfolioDock|ThreeArtifact|DocsArticle|DocsContents/);
  assert.match(portfolio, /Engineer/);
  assert.match(portfolio, /with heart of writer\./);
  assert.match(portfolio, /Systems, not demos\./);
  assert.match(css, /v4-project-grid/);
  assert.match(css, /v4-general/);
});

test("both portfolio editions show the General overview and preserve old bookmarks", () => {
  const editorial = read("src/app/portfolio-editorial.css");
  for (const name of ["EditorialPortfolio", "PortfolioV4"]) {
    const source = read(`src/components/portfolio/${name}.tsx`);
    assert.match(source, /id="general" aria-labelledby="general-heading"/);
    assert.match(source, /id="experience"/);
    assert.match(source, /<GeneralOverview \/>/);
    assert.doesNotMatch(source, /@\/data\/experience/);
  }
  assert.match(editorial, /\.editorial-general \.portfolio-capabilities \{ grid-template-columns: 1fr;/);
});

test("GitHub Pages static export remains configured", () => {
  const config = read("next.config.mjs");
  const workflow = read(".github/workflows/deploy-pages.yml");
  assert.match(config, /output: "export"/);
  assert.match(config, /basePath/);
  assert.match(workflow, /STATIC_EXPORT/);
  assert.match(workflow, /upload-pages-artifact/);
});

test("responsive and reduced-motion guards are present", () => {
  const css = read("src/app/globals.css") + read("src/app/portfolio-v4.css") + read("src/app/portfolio-editorial.css");
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /max-width: 720px/);
  assert.match(css, /overflow-x: hidden/);
  assert.match(css, /focus-visible/);
});

test("Windows 98 shell offers genuine navigation and accessible case files", () => {
  const source = read("src/components/portfolio/PortfolioV4.tsx");
  const css = read("src/app/portfolio-v4.css");
  assert.match(source, /retro-desktop-shortcuts/);
  assert.match(source, /<details className="retro-start-menu">/);
  assert.match(source, /<details className="retro-case-details" id=\{project\.id\} data-case-study>/);
  assert.match(source, /project\.problem/);
  assert.match(source, /project\.whyNotEverything/);
  assert.match(source, /withBasePath\(site\.resumeUrl\)/);
  assert.match(css, /--retro-face: #c0c0c0/);
  assert.match(css, /retro-window-caption/);
  assert.match(css, /retro-marquee/);
  assert.match(css, /retro-rainbow/);
  assert.match(css, /retro-hit-counter/);
  assert.match(css, /retro-start-panel/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /\.portfolio-v4 :focus-visible/);
});


test("desktop kitten is a lightweight and optional local video", () => {
  const source = read("src/components/portfolio/DesktopCat.tsx");
  const page = read("src/components/portfolio/PortfolioV4.tsx");
  assert.match(page, /<DesktopCat \/>/);
  assert.match(source, /withBasePath\("\/media\/desktop-kitten\.mp4"\)/);
  assert.match(source, /desktop-kitten-poster\.webp/);
  assert.match(source, /prefers-reduced-motion: reduce/);
  assert.match(source, /Minimize desktop kitten/);
  assert.match(source, /Play kitten animation/);
  assert.ok(fs.statSync("public/media/desktop-kitten.mp4").size < 100_000);
  assert.ok(fs.statSync("public/media/desktop-kitten-poster.webp").size < 20_000);
});

test("book cover assets are stored as WebP images, not base64 text", () => {
  const directory = "public/book-covers";
  const covers = fs.readdirSync(directory).filter((name) => name.endsWith(".webp"));
  assert.ok(covers.length > 0);
  for (const name of covers) {
    const bytes = fs.readFileSync(`${directory}/${name}`);
    assert.equal(bytes.toString("ascii", 0, 4), "RIFF", name);
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP", name);
    assert.equal(bytes.readUInt32LE(4) + 8, bytes.length, name);
  }
});

test("static configuration supports both project and custom-domain URLs", async () => {
  const originalStatic = process.env.STATIC_EXPORT;
  const originalPath = process.env.PAGES_BASE_PATH;
  try {
    process.env.STATIC_EXPORT = "true";
    delete process.env.PAGES_BASE_PATH;
    const project = (await import("../next.config.mjs?project-url")).default;
    assert.equal(project.basePath, "/portfolio");
    assert.equal(project.env.NEXT_PUBLIC_BASE_PATH, "/portfolio");
    process.env.PAGES_BASE_PATH = "";
    const root = (await import("../next.config.mjs?custom-domain")).default;
    assert.equal(root.basePath, "");
    assert.equal(root.assetPrefix, "");
    assert.equal(root.env.NEXT_PUBLIC_BASE_PATH, "");
    process.env.STATIC_EXPORT = "false";
    process.env.PAGES_BASE_PATH = "/portfolio";
    const server = (await import("../next.config.mjs?server")).default;
    assert.equal(server.env.NEXT_PUBLIC_BASE_PATH, "");
    assert.equal(server.output, undefined);
  } finally {
    if (originalStatic === undefined) delete process.env.STATIC_EXPORT;
    else process.env.STATIC_EXPORT = originalStatic;
    if (originalPath === undefined) delete process.env.PAGES_BASE_PATH;
    else process.env.PAGES_BASE_PATH = originalPath;
  }
});

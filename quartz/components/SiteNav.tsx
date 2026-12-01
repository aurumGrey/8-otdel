import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { resolveRelative, SimpleSlug } from "../util/path"

const LINKS: { slug: SimpleSlug; label: string }[] = [
  { slug: "Граф", label: "Граф" },
  { slug: "Дашборд", label: "Дашборд" },
  { slug: "Аналитика-продаж", label: "Аналитика" },
  { slug: "Агенты", label: "Агенты" },
  { slug: "Объекты", label: "Объекты" },
  { slug: "Застройщики", label: "Застройщики" },
  { slug: "Canvas", label: "Canvas" },
]

const SiteNav: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
  const cur = fileData.slug
  return (
    <nav class={classNames(displayClass, "site-nav")}>
      {LINKS.map((l) => {
        const active = cur === l.slug || (cur && cur.startsWith(l.slug + "/"))
        return (
          <a href={resolveRelative(fileData.slug!, l.slug)} class={active ? "active" : undefined}>
            {l.label}
          </a>
        )
      })}
    </nav>
  )
}

SiteNav.css = `
.site-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.35rem;
  margin: 0.4rem 0 0.8rem;
}
.site-nav a {
  font-size: 0.82rem;
  color: var(--darkgray);
  text-decoration: none;
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
  border: 1px solid var(--lightgray);
}
.site-nav a:hover, .site-nav a.active {
  color: var(--secondary);
  border-color: var(--secondary);
  background: var(--light);
}
header .site-nav { margin: 0; }
header {
  margin: 0.4rem 0 0.8rem !important;
  gap: 0.6rem !important;
}
`

export default (() => SiteNav) satisfies QuartzComponentConstructor

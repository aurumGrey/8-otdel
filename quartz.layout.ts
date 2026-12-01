import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [Component.SiteNav()],
  afterBody: [],
  footer: Component.Footer({
    links: {
      "Граф": "/8-otdel/Граф",
      "Дашборд": "/8-otdel/Дашборд",
      "Canvas": "/8-otdel/Canvas",
      "Отчёт по сделкам": "/8-otdel/Аналитика-продаж/Отчёт",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
    }),
    Component.SiteNav(),
    Component.Explorer(),
  ],
  right: [
    Component.Graph({
      localGraph: { depth: 2, fontSize: 0.72, scale: 1.2, linkDistance: 40, showTags: false, focusOnHover: true },
      globalGraph: { depth: -1, fontSize: 0.62, scale: 0.95, linkDistance: 42, showTags: false, enableRadial: false, focusOnHover: true },
    }),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    Component.SiteNav(),
    Component.Explorer(),
  ],
  right: [
    Component.Graph({
      localGraph: { depth: 1, fontSize: 0.72, scale: 1.1, linkDistance: 36, showTags: false, focusOnHover: true },
      globalGraph: { depth: -1, fontSize: 0.62, scale: 0.95, linkDistance: 42, showTags: false, enableRadial: false, focusOnHover: true },
    }),
  ],
}


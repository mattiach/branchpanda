// Every line of on-screen text lives here. Feature claims follow the README.
export const copy = {
  opening: {
    first: "One folder. One page load.",
    second: "Again, and again, and",
    last: "again.",
  },
  intro: {
    tagline: "An IDE-like file explorer for GitHub, right inside your browser.",
  },
  explorer: {
    eyebrow: "Explore",
    title: "Tree explorer",
    body: "The whole repository in a sidebar. Jump between files without losing your place.",
  },
  search: {
    eyebrow: "Find",
    title: "Fuzzy search",
    body: "Find any file by name or path, across the whole repository.",
    query: "search",
    results: [
      "src/components/explorer/SearchBar.tsx",
      "src/components/explorer/SearchResults.tsx",
      "src/hooks/useFileSearch.ts",
    ],
  },
  home: {
    eyebrow: "Start",
    title: "Any public repo",
    body: "Type owner/repo, reopen a recent one, or try an example.",
  },
  features: {
    eyebrow: "Read",
    headline: "Code, the way an editor shows it.",
    items: [
      {
        title: "Highlighting",
        body: "Syntax colours, line numbers, wrapping and Markdown preview.",
      },
      {
        title: "Branches",
        body: "Switch from the breadcrumbs. The last one is remembered.",
      },
      {
        title: "Quick actions",
        body: "Copy paths and URLs, download files, copy git clone.",
      },
    ],
  },
  free: {
    lines: ["No login required.", "Works on Chrome", "and Firefox."],
  },
  closing: {
    phrases: ["Browse.", "Search.", "Ship."],
    stores: "Chrome Web Store  ·  Firefox Add-ons",
  },
} as const;

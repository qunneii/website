import type { ComponentType } from "react";
import { createBrowserRouter } from "react-router-dom";
import { SiteLayout } from "@/components/layout/SiteLayout.tsx";
import { HomePage } from "@/pages/home/HomePage.tsx";
import { MenuPage } from "@/pages/menu/MenuPage.tsx";
import { MENU_LINKS } from "@/pages/menu/menuLinks.ts";
import { NotFoundPage } from "@/pages/not-found/NotFoundPage.tsx";
import { PlaceholderPage } from "@/pages/placeholder/PlaceholderPage.tsx";

/**
 * Pages behind the menu images that have a real design. Each is loaded only
 * when visited, so its code (e.g. the physics engine) stays out of the main bundle.
 * Any MENU_LINKS path not listed here shows a placeholder.
 */
const DESIGNED_PAGES: Record<string, () => Promise<{ Component: ComponentType }>> = {
  "page-1": () => import("@/pages/literature/LiteraturePage.tsx").then((m) => ({ Component: m.LiteraturePage })),
};

/**
 * Add a page by creating src/pages/<name>/ and registering a child route here.
 * Each page owns its component and CSS module, so it can change without touching the others.
 * The pages linked from the menu photo come from MENU_LINKS; give one a real design by
 * adding its path to DESIGNED_PAGES above.
 */
export const router = createBrowserRouter([
  {
    path: "/",
    element: <SiteLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "menu", element: <MenuPage /> },
      ...MENU_LINKS.map(({ label, path }) =>
        DESIGNED_PAGES[path]
          ? { path, lazy: DESIGNED_PAGES[path], hydrateFallbackElement: <div style={{ minHeight: "100dvh" }} /> }
          : { path, element: <PlaceholderPage title={label} /> },
      ),
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

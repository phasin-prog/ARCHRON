// app/sitemap.ts | ARCHRON Phase 20: SEO Sitemap Architecture
// เฉพาะเส้นทางจริง (canonical) เท่านั้น - ไม่รวมเส้นทาง redirect เดิม
import type { MetadataRoute } from "next";
import {
  getPublicEntrySummaries,
  getPublicReadingSets,
  getPublicSchools,
} from "@/lib/content/publishing/public-source";
import {
  getAllDisciplines,
  getPublishedCourses,
  getPublishedLearningPaths,
} from "@/lib/content/core/loader";
import { THEMES } from "@/lib/content/core/seeds/themes";
import { isArticleRouteEntry, isConceptRouteEntry } from "@/lib/content/routing";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://archron.org";
  const now = new Date();

  const staticRoutes = [
    { route: "", priority: 1.0, freq: "daily" as const },
    { route: "/library", priority: 0.9, freq: "weekly" as const },
    { route: "/lexicon", priority: 0.8, freq: "weekly" as const },
    { route: "/constellation", priority: 0.8, freq: "weekly" as const },
    { route: "/thinkers", priority: 0.8, freq: "weekly" as const },
    { route: "/disciplines", priority: 0.8, freq: "weekly" as const },
    { route: "/schools", priority: 0.8, freq: "weekly" as const },
    { route: "/learning", priority: 0.8, freq: "weekly" as const },
    { route: "/labs", priority: 0.7, freq: "monthly" as const },
    { route: "/about", priority: 0.7, freq: "monthly" as const },
    { route: "/learning/flashcards", priority: 0.6, freq: "monthly" as const },
    { route: "/search", priority: 0.5, freq: "monthly" as const },
    { route: "/faq", priority: 0.5, freq: "monthly" as const },
    { route: "/manifesto", priority: 0.5, freq: "monthly" as const },
    { route: "/vault", priority: 0.4, freq: "monthly" as const },
    { route: "/support", priority: 0.4, freq: "monthly" as const },
  ].map(({ route, priority, freq }) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: freq,
    priority,
  }));

  // Published entries from DB (fallback static seed)
  const published = await getPublicEntrySummaries();

  // articles
  const articleRoutes = published
    .filter(isArticleRouteEntry)
    .map((e) => ({
      url: `${baseUrl}/articles/${e.slug}`,
      lastModified: new Date(e.updatedAt ?? e.publishedAt ?? now),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  // concepts (concept, source-note, symbol, term)
  const conceptRoutes = published
    .filter(isConceptRouteEntry)
    .map((e) => ({
      url: `${baseUrl}/concepts/${e.slug}`,
      lastModified: new Date(e.updatedAt ?? e.publishedAt ?? now),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  // persons
  const thinkerRoutes = published
    .filter((e) => e.contentType === "person")
    .map((e) => ({
      url: `${baseUrl}/thinkers/${e.slug}`,
      lastModified: new Date(e.updatedAt ?? e.publishedAt ?? now),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  // books
  const bookRoutes = published
    .filter((e) => e.contentType === "book")
    .map((e) => ({
      url: `${baseUrl}/books/${e.slug}`,
      lastModified: new Date(e.updatedAt ?? e.publishedAt ?? now),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  // disciplines
  const disciplineRoutes = getAllDisciplines().map((d) => ({
    url: `${baseUrl}/disciplines/${d.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // schools
  const schools = await getPublicSchools();
  const schoolRoutes = schools.map((s) => ({
    url: `${baseUrl}/schools/${s.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // learning paths, courses, and lessons
  const learningPathRoutes = getPublishedLearningPaths().map((p) => ({
    url: `${baseUrl}/learning/paths/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  const courses = getPublishedCourses();
  const courseRoutes = courses.map((c) => ({
    url: `${baseUrl}/learning/courses/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  const lessonRoutes = courses.flatMap((course) =>
    course.modules.flatMap((mod) =>
      mod.lessons
        .filter((lesson) => lesson.status === "published")
        .map((lesson) => ({
          url: `${baseUrl}/learning/lessons/${lesson.slug}`,
          lastModified: now,
          changeFrequency: "monthly" as const,
          priority: 0.6,
        })),
    ),
  );

  // reading sets
  const readingSets = await getPublicReadingSets();
  const setRoutes = readingSets.map((r) => ({
    url: `${baseUrl}/reading-sets/${r.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // themes (static only)
  const themeRoutes = THEMES.map((t) => ({
    url: `${baseUrl}/themes/${t.key}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...conceptRoutes,
    ...articleRoutes,
    ...thinkerRoutes,
    ...bookRoutes,
    ...disciplineRoutes,
    ...schoolRoutes,
    ...learningPathRoutes,
    ...courseRoutes,
    ...lessonRoutes,
    ...setRoutes,
    ...themeRoutes,
  ];
}

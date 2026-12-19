import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { personalProfile } from '@/data/personal';
import { projects } from '@/data/projects';

interface RouteMeta {
  title: string;
  description: string;
}

const SITE_URL =
  import.meta.env.VITE_SITE_URL?.replace(/\/$/, '') ||
  (typeof window !== 'undefined' ? window.location.origin : '');

function resolveRouteMeta(pathname: string): RouteMeta {
  if (pathname === '/projects') {
    return {
      title: `Projects — ${personalProfile.fullName} | ${personalProfile.role}`,
      description:
        'Explore Data Analytics case studies by Sindhumathi K covering fraud detection, agricultural price prediction, and retail cohort analysis.',
    };
  }
  if (pathname === '/analytics-lab') {
    return {
      title: `Analytics Laboratory — ${personalProfile.fullName}`,
      description:
        'Interactive browser-only Analytics Lab featuring CSV uploads, 8 chart types, descriptive statistics, Pearson correlation, and outlier detection.',
    };
  }
  if (pathname === '/admin') {
    return {
      title: `Admin — ${personalProfile.fullName}`,
      description: 'Protected inquiry management dashboard.',
    };
  }
  const project = projects.find((item) => item.route === pathname);
  if (project) {
    return {
      title: `${project.shortTitle} — ${personalProfile.fullName}`,
      description: project.summary,
    };
  }
  return {
    title: `${personalProfile.fullName} — ${personalProfile.role} Portfolio`,
    description: personalProfile.intro,
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Dynamically synchronizes per-route SEO metadata, canonical link, Open Graph,
 * Twitter/X cards, robots directive (noindex for /admin), and JSON-LD schema.
 */
export function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = resolveRouteMeta(pathname);
    document.title = meta.title;

    setMetaTag('name', 'description', meta.description);
    setMetaTag('name', 'robots', pathname === '/admin' ? 'noindex, nofollow' : 'index, follow');

    const canonicalUrl = `${SITE_URL}${pathname}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('property', 'og:url', canonicalUrl);

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);

    // JSON-LD structured data (verified facts only)
    const schemaId = 'portfolio-json-ld';
    let script = document.getElementById(schemaId);
    if (!script) {
      script = document.createElement('script');
      script.id = schemaId;
      script.setAttribute('type', 'application/ld+json');
      document.head.appendChild(script);
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Person',
          name: personalProfile.fullName,
          jobTitle: personalProfile.role,
          email: `mailto:${personalProfile.email}`,
          telephone: personalProfile.phone,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Tirupur',
            addressRegion: 'Tamil Nadu',
            addressCountry: 'India',
          },
          alumniOf: {
            '@type': 'CollegeOrUniversity',
            name: 'VSB College of Engineering Technical Campus',
          },
          sameAs: personalProfile.socialLinks
            .filter((link) => link.platform === 'linkedin' || link.platform === 'github')
            .map((link) => link.href),
          knowsAbout: [
            'Python',
            'MySQL',
            'Advanced Excel',
            'Power BI',
            'Pandas',
            'NumPy',
            'Statistical Analysis',
            'Data Visualization',
          ],
          url: SITE_URL || undefined,
        },
        {
          '@type': 'WebSite',
          name: `${personalProfile.fullName} — ${personalProfile.role} Portfolio`,
          url: SITE_URL || undefined,
          description: personalProfile.intro,
        },
      ],
    };

    script.textContent = JSON.stringify(structuredData);
  }, [pathname]);

  return null;
}

# SEO System Integration Examples

Complete examples of how to use the SEO automation system in your pages.

---

## Example 1: Project Detail Page

```tsx
import { generateMetaTags, generateSchemaMarkup, generateOpenGraphTags } from '@/lib/generateSEO';
import { generateCanonical } from '@/lib/canonical';
import Breadcrumbs from '@/components/Breadcrumbs';

// In generateMetadata function:
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: 'Not Found' };

  const metaTags = generateMetaTags(project, 'project');
  const ogTags = generateOpenGraphTags(project, 'project');

  return {
    title: metaTags.title,
    description: metaTags.description,
    keywords: metaTags.keywords,
    alternates: {
      canonical: metaTags.canonical,
    },
    openGraph: {
      title: ogTags.title,
      description: ogTags.description,
      images: [ogTags.image],
      url: ogTags.url,
      type: ogTags.type,
    },
  };
}

// In page component:
export default function ProjectPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug);
  const schemas = generateSchemaMarkup(project);

  return (
    <>
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.residentialComplex) }}
      />
      
      {/* Canonical */}
      <link rel="canonical" href={generateCanonical('project', { project })} />
      
      {/* Breadcrumbs */}
      <Breadcrumbs project={project} pageType="project" />
      
      {/* Page content */}
    </>
  );
}
```

---

## Example 2: Property Type Page

```tsx
import { generateMetaTags } from '@/lib/generateSEO';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const metaTags = generateMetaTags(undefined, 'property-type', {
    propertyType: params.type as PropertyType,
    city: 'Bangalore',
  });

  return {
    title: metaTags.title,
    description: metaTags.description,
    keywords: metaTags.keywords,
    alternates: {
      canonical: metaTags.canonical,
    },
  };
}
```

---

## Example 3: Location Page

```tsx
import { generateMetaTags } from '@/lib/generateSEO';
import Breadcrumbs from '@/components/Breadcrumbs';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const metaTags = generateMetaTags(undefined, 'location', {
    city: params.city,
    locality: params.locality,
  });

  return {
    title: metaTags.title,
    description: metaTags.description,
    keywords: metaTags.keywords,
  };
}

export default function LocationPage({ params }: PageProps) {
  return (
    <>
      <Breadcrumbs
        pageType="location"
        additionalData={{
          city: params.city,
          locality: params.locality,
        }}
      />
      {/* Page content */}
    </>
  );
}
```

---

## Example 4: Using Keywords

```tsx
import { generateAllKeywords } from '@/lib/generateKeywords';

const keywords = generateAllKeywords(project);
// Returns:
// {
//   primary: ["4 bhk villa whitefield", "luxury villas bangalore", ...],
//   secondary: [...],
//   longTail: ["best villa in whitefield bangalore", ...],
//   semantic: ["luxury homes", "premium residences", ...]
// }
```

---

## Example 5: Using Internal Links

```tsx
import { generateAllInternalLinks } from '@/lib/internalLinks';

const links = generateAllInternalLinks(project, blogPosts);

// Use in page:
{links.relatedProjects.map(link => (
  <Link href={link.url} key={link.url}>
    {link.text}
  </Link>
))}
```

---

## Example 6: Complete SEO Setup

```tsx
// app/projects/[slug]/page.tsx
import { generateMetaTags, generateSchemaMarkup } from '@/lib/generateSEO';
import { generateCanonical } from '@/lib/canonical';
import { generateAllKeywords } from '@/lib/generateKeywords';
import { generateAllInternalLinks } from '@/lib/internalLinks';
import Breadcrumbs from '@/components/Breadcrumbs';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: 'Not Found' };

  // Auto-generate all SEO elements
  const metaTags = generateMetaTags(project, 'project');
  
  return {
    title: metaTags.title,
    description: metaTags.description,
    keywords: metaTags.keywords,
    alternates: {
      canonical: metaTags.canonical,
    },
  };
}

export default function ProjectPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug);
  
  // Auto-generate schema
  const schemas = generateSchemaMarkup(project);
  
  // Auto-generate keywords
  const keywords = generateAllKeywords(project);
  
  // Auto-generate internal links
  const internalLinks = generateAllInternalLinks(project, []);
  
  return (
    <>
      {/* All Schema Markup */}
      {Object.values(schemas).map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      
      {/* Canonical */}
      <link rel="canonical" href={generateCanonical('project', { project })} />
      
      {/* Breadcrumbs */}
      <Breadcrumbs project={project} pageType="project" />
      
      {/* Internal Links Section */}
      <section>
        <h2>Related Projects</h2>
        {internalLinks.relatedProjects.map(link => (
          <Link href={link.url}>{link.text}</Link>
        ))}
      </section>
      
      {/* Page content */}
    </>
  );
}
```

---

**All SEO is now automatic!** Just add projects to config.json and everything generates automatically. 🚀


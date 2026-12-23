/**
 * WordPress Export -> Multi-Tenant Platform Migration Script
 * Reads legacy WordPress JSON export items, normalizes slugs/locales,
 * validates required fields, and outputs a migration validation report.
 *
 * Usage: npx ts-node scripts/migrate-wordpress-export.ts
 */

interface LegacyWordPressPost {
  id: number;
  slug: string;
  title: string;
  content: string;
  locale?: string;
  postType: 'property' | 'article' | 'faq';
  status: 'publish' | 'draft';
  oldUrl: string;
}

interface ValidationReport {
  totalProcessed: number;
  migrated: number;
  skippedDrafts: number;
  errors: Array<{ id: number; reason: string }>;
  redirectRules: Array<{ from: string; to: string; status: number }>;
}

const SAMPLE_WP_EXPORT: LegacyWordPressPost[] = [
  {
    id: 101,
    slug: 'kilimani-skyline-residence',
    title: 'Kilimani Skyline Residence',
    content: '4-bedroom penthouse overlooking Nairobi Arboretum.',
    locale: 'en',
    postType: 'property',
    status: 'publish',
    oldUrl: '/old-properties/kilimani-skyline-residence',
  },
  {
    id: 102,
    slug: 'market-updates-east-africa',
    title: 'East Africa Property Outlook 2026',
    content: 'Regional commercial and residential growth insights.',
    locale: 'fr',
    postType: 'article',
    status: 'publish',
    oldUrl: '/category/market-updates',
  },
  {
    id: 103,
    slug: 'unpublished-draft',
    title: 'Internal Draft',
    content: 'Pending review',
    postType: 'article',
    status: 'draft',
    oldUrl: '/draft-103',
  },
];

function runMigrationValidation(items: LegacyWordPressPost[]): ValidationReport {
  const report: ValidationReport = {
    totalProcessed: items.length,
    migrated: 0,
    skippedDrafts: 0,
    errors: [],
    redirectRules: [],
  };

  for (const item of items) {
    if (item.status !== 'publish') {
      report.skippedDrafts += 1;
      continue;
    }
    if (!item.slug || !item.title) {
      report.errors.push({ id: item.id, reason: 'Missing required slug or title' });
      continue;
    }

    const locale = ['en', 'fr', 'pt', 'ar'].includes(item.locale || '') ? item.locale : 'en';
    const targetPath =
      item.postType === 'property'
        ? `/tenant/demo/properties?lang=${locale}`
        : item.postType === 'faq'
          ? `/tenant/demo/faqs?lang=${locale}`
          : `/tenant/demo/blog?lang=${locale}`;

    report.redirectRules.push({
      from: item.oldUrl,
      to: targetPath,
      status: 301,
    });
    report.migrated += 1;
  }

  return report;
}

const report = runMigrationValidation(SAMPLE_WP_EXPORT);
console.log('=== WordPress Content Migration Validation Report ===');
console.log(JSON.stringify(report, null, 2));

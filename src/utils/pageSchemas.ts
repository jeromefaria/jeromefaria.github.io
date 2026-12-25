import { siteConfig, social } from '@/data/navigation';
import type { NewsletterIssue } from '@/data/newsletter/types';
import { pressQuotes } from '@/data/press';
import { localize } from '@/i18n/localized';
import { BCP47_LOCALE, DEFAULT_LOCALE, type Locale } from '@/i18n/messages';
import type { SchemaBlogPosting, SchemaBreadcrumbList, SchemaContactPage, SchemaProfilePerson, SchemaQuotationList, SchemaWebSite } from '@/types/schema';
import type { Essay } from '@/types/writing';

import { stripHtml } from './stripHtml';

export const createPersonSchema = (locale: Locale = DEFAULT_LOCALE): SchemaProfilePerson => {
  const { alias, discogsArtistUrl } = siteConfig.author;
  const sameAs = [...social.map(link => link.url), ...(discogsArtistUrl ? [discogsArtistUrl] : [])];

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.author.name,
    ...(alias ? { alternateName: alias } : {}),
    url: siteConfig.url,
    jobTitle: localize(siteConfig.tagline, locale),
    description: localize(siteConfig.description, locale),
    image: `${siteConfig.url}${siteConfig.image}`,
    sameAs,
  };
};

export const createWebSiteSchema = (locale: Locale = DEFAULT_LOCALE): SchemaWebSite => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteConfig.title,
  url: siteConfig.url,
  description: localize(siteConfig.description, locale),
  inLanguage: BCP47_LOCALE[locale],
  author: { '@type': 'Person', name: siteConfig.author.name, url: siteConfig.url },
});

interface BreadcrumbCrumb {
  name: string;
  url: string;
}

const homeCrumb: BreadcrumbCrumb = { name: siteConfig.title, url: siteConfig.url };

export const createBreadcrumbSchema = (trail: BreadcrumbCrumb[]): SchemaBreadcrumbList => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [homeCrumb, ...trail].map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: crumb.url,
  })),
});

export const createEssayBreadcrumbSchema = (essay: Essay, canonicalUrl: string): SchemaBreadcrumbList =>
  createBreadcrumbSchema([
    { name: 'Writing', url: `${siteConfig.url}/writing` },
    { name: essay.title, url: canonicalUrl },
  ]);

interface BlogPostingInput {
  headline: string;
  description: string;
  date: string;
  canonicalUrl: string;
}

const createBlogPosting = ({ headline, description, date, canonicalUrl }: BlogPostingInput): SchemaBlogPosting => {
  const person = { '@type': 'Person' as const, name: siteConfig.author.name, url: siteConfig.url };

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline,
    description,
    datePublished: date,
    dateModified: date,
    inLanguage: 'en',
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    author: person,
    publisher: person,
  };
};

export const createBlogPostingSchema = (essay: Essay, canonicalUrl: string): SchemaBlogPosting =>
  createBlogPosting({ headline: essay.title, description: essay.description, date: essay.date, canonicalUrl });

export const createNewsletterIssueSchema = (issue: NewsletterIssue, canonicalUrl: string): SchemaBlogPosting =>
  createBlogPosting({ headline: issue.subject, description: issue.subject, date: issue.date, canonicalUrl });

export const createNewsletterBreadcrumbSchema = (issue: NewsletterIssue, canonicalUrl: string): SchemaBreadcrumbList =>
  createBreadcrumbSchema([
    { name: 'Newsletter', url: `${siteConfig.url}/newsletter` },
    { name: issue.subject, url: canonicalUrl },
  ]);

export const createPressPageSchema = (locale: Locale = DEFAULT_LOCALE): SchemaQuotationList => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: `Press — ${siteConfig.author.name}`,
  numberOfItems: pressQuotes.length,
  itemListElement: pressQuotes.map((quote, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Quotation',
      text: stripHtml(localize(quote.quote, locale)),
      author: { '@type': 'Organization', name: quote.source },
      about: { '@type': 'Person', name: siteConfig.author.name, url: siteConfig.url },
      ...(quote.url ? { citation: quote.url } : {}),
    },
  })),
});

export const createContactPageSchema = (locale: Locale = DEFAULT_LOCALE): SchemaContactPage => ({
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  inLanguage: BCP47_LOCALE[locale],
  mainEntity: {
    '@type': 'Person',
    name: siteConfig.author.name,
    email: siteConfig.author.email,
    url: siteConfig.url,
  },
});

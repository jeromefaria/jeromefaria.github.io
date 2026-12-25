<script setup lang="ts">
import { computed } from 'vue';

import NewsletterBlock from '@/components/NewsletterBlock.vue';
import StaticPage from '@/components/StaticPage.vue';
import { siteConfig } from '@/data/navigation';
import type { NewsletterIssue } from '@/data/newsletter/types';
import { formatLongDate } from '@/utils/formatters';
import { resolveIssueBlocks } from '@/utils/newsletterBlocks';
import { createNewsletterBreadcrumbSchema, createNewsletterIssueSchema } from '@/utils/pageSchemas';

const props = defineProps<{ issue: NewsletterIssue }>();

const canonicalUrl = `${siteConfig.url}/newsletter/${props.issue.id}`;

const head = {
  title: `${props.issue.subject} — ${siteConfig.author.name}`,
  description: props.issue.subject,
  ogType: 'article',
  schema: [
    createNewsletterIssueSchema(props.issue, canonicalUrl),
    createNewsletterBreadcrumbSchema(props.issue, canonicalUrl),
  ],
};

const blocks = computed(() => resolveIssueBlocks(props.issue.blocks));
</script>

<template>
  <StaticPage
    :head="head"
    data-page="newsletter-issue"
  >
    <div class="newsletter-issue">
      <p class="newsletter-issue__eyebrow">
        Newsletter · {{ formatLongDate(issue.date) }}
      </p>

      <div class="newsletter-issue__blocks">
        <NewsletterBlock
          v-for="(block, index) in blocks"
          :key="index"
          :block="block"
        />
      </div>
    </div>
  </StaticPage>
</template>

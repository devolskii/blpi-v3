import { defineArrayMember, defineField, defineType } from 'sanity';

const sameLanguagePostFilter = ({ document }: { document?: Record<string, unknown> }) => {
  const language = document?.language;
  if (!language) {
    return { filter: '_type == "post"' };
  }
  return {
    filter: '_type == "post" && language == $language',
    params: { language },
  };
};

const postRef = (name: string, title: string, required = false) =>
  defineField({
    name,
    title,
    type: 'reference',
    to: [{ type: 'post' }],
    options: { filter: sameLanguagePostFilter },
    validation: required ? (Rule) => Rule.required() : undefined,
  });

const postRefList = (name: string, title: string, exactOrMax: number) =>
  defineField({
    name,
    title,
    type: 'array',
    validation: (Rule) => Rule.max(exactOrMax),
    of: [
      defineArrayMember({
        type: 'reference',
        to: [{ type: 'post' }],
        options: { filter: sameLanguagePostFilter },
      }),
    ],
  });

export const homepageType = defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  groups: [
    { name: 'topLead', title: '1. Top Lead', default: true },
    { name: 'middleLeft', title: '2. Middle Left' },
    { name: 'middleCenter', title: '3. Middle Center' },
    { name: 'rightSidebar', title: '4. Right Sidebar' },
    { name: 'lowerSection', title: '5. Lower & Bottom' },
  ],
  fields: [
    defineField({
      name: 'language',
      type: 'string',
      readOnly: true,
      hidden: true,
    }),
    defineField({
      name: 'title',
      title: 'Internal Label',
      type: 'string',
      initialValue: 'Front Page',
      validation: (Rule) => Rule.required(),
    }),

    // =========================================================
    // 1. TOP LEFT AND CENTER (Lead Story + 3 Related Stories)
    // =========================================================
    defineField({
      name: 'topLead',
      title: 'Top Lead Section',
      description:
        'Headline, summary & author on left; main image & share bar on right; 3 related stories below summary.',
      group: 'topLead',
      type: 'object',
      fields: [
        postRef('mainStory', 'Lead Story Post', true),
        defineField({
          name: 'kickerOverride',
          title: 'Custom Kicker (Optional)',
          description: 'Defaults to Category / Tag if left blank.',
          type: 'string',
        }),
        postRefList('relatedStories', 'Three Related Stories (Below Summary)', 3),
      ],
    }),

    // =========================================================
    // 2. MIDDLE LEFT COLUMN
    // =========================================================
    defineField({
      name: 'middleLeft',
      title: 'Middle Left Column',
      group: 'middleLeft',
      type: 'object',
      fields: [
        defineField({
          name: 'recruitmentCampaign',
          title: '1. Recruitment Campaign',
          type: 'object',
          fields: [
            defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
            defineField({
              name: 'href',
              title: 'Link URL',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'ctaLabel',
              title: 'Button Label',
              type: 'string',
              initialValue: 'KNOW MORE',
            }),
            defineField({ name: 'image', type: 'image', options: { hotspot: true } }),
          ],
        }),
        defineField({
          name: 'publicationSubscription',
          title: '2. Publication Subscription',
          type: 'object',
          fields: [
            defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
            defineField({
              name: 'href',
              title: 'Link URL',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'ctaLabel',
              title: 'Button Label',
              type: 'string',
              initialValue: 'KNOW MORE',
            }),
            defineField({ name: 'image', type: 'image', options: { hotspot: true } }),
          ],
        }),
        postRef('firstFeature', '3. Top Feature Box (e.g. Student Politics)'),
        postRef('secondFeature', '4. Bottom Feature Box (e.g. Worldwide Socialism)'),
      ],
    }),

    // =========================================================
    // 3. MIDDLE CENTER COLUMN
    // =========================================================
    defineField({
      name: 'middleCenter',
      title: 'Middle Center Column',
      group: 'middleCenter',
      type: 'object',
      fields: [
        postRef('primaryFeature', '1. Primary Feature (e.g. Theoretical / Gramsci)'),
        postRef('bulletinFeature', '2. Secondary Feature (e.g. Election Bulletin)'),
        postRefList('sideBySideArticles', '3. Two Articles Side by Side', 2),
        postRef('bottomFeature', '4. Bottom Feature (e.g. United Front)'),
      ],
    }),

    // =========================================================
    // 4. RIGHT SIDEBAR
    // =========================================================
    defineField({
      name: 'rightSidebar',
      title: 'Right Sidebar',
      group: 'rightSidebar',
      type: 'object',
      fields: [
        defineField({
          name: 'featuredVideo',
          title: '1. Featured Video',
          type: 'object',
          fields: [
            defineField({ name: 'title', type: 'string' }),
            defineField({ name: 'href', title: 'Video URL or Page Link', type: 'string' }),
            defineField({
              name: 'image',
              title: 'Thumbnail',
              type: 'image',
              options: { hotspot: true },
            }),
          ],
        }),
        // Note: Tab 1 ("LATEST ARTICLES") auto-fetches newest posts via GROQ.
        // Optional manual overrides for the other two tabs:
        postRefList('mostViewedOverride', '2b. Tabbed Feed: Most Viewed (Max 5)', 5),
        postRefList('mostSharedOverride', '2c. Tabbed Feed: Most Shared (Max 5)', 5),
        defineField({
          name: 'quoteBox',
          title: '3. Historical Quotation Box',
          type: 'object',
          fields: [
            defineField({ name: 'text', title: 'Quote Text', type: 'text' }),
            defineField({ name: 'attribution', title: 'Attribution', type: 'string' }),
            defineField({ name: 'date', title: 'Date / Context', type: 'string' }),
            defineField({ name: 'href', title: 'Link URL', type: 'string' }),
            defineField({ name: 'image', type: 'image', options: { hotspot: true } }),
          ],
        }),
        postRef('programDocument', '4. Program and Constitution'),
        postRef('classicFeature', '5. Classic Feature (e.g. Spanish Revolution)'),
      ],
    }),

    // =========================================================
    // 5. LOWER FULL-WIDTH & BOTTOM ROWS
    // =========================================================
    defineField({
      name: 'lowerSection',
      title: 'Lower & Bottom Sections',
      group: 'lowerSection',
      type: 'object',
      fields: [
        postRef('fullWidthBanner', '1. Lower Full-Width Feature Banner (e.g. Nepal)'),
        postRefList('fourColumnRow', '2. Four-Column Article Row (Below Banner)', 4),
        postRefList('bottomTwoColumnRow', '3. Bottom Two-Column Split Row', 2),
      ],
    }),
  ],
  preview: {
    select: { title: 'title', language: 'language' },
    prepare({ title, language }) {
      return {
        title: title || 'Homepage',
        subtitle: `[${(language || 'unassigned').toUpperCase()}] Front Page Layout`,
      };
    },
  },
});

import { defineField, defineType } from 'sanity';

export const categoryType = defineType({
  name: 'categories',
  title: 'Categories',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Category Title',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title.en',
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      en: 'title.en',
      bn: 'title.bn',
      slug: 'slug.current',
    },
    prepare({ en, bn, slug }) {
      return {
        title: `${en || ''} / ${bn || ''}`,
        subtitle: slug ? `/category/${slug}` : '',
      };
    },
  },
});

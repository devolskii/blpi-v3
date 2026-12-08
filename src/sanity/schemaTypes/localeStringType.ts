import { defineField, defineType } from 'sanity';

export const localeStringType = defineType({
  name: 'localeString',
  title: 'Localized String',
  type: 'object',
  fields: [
    defineField({
      name: 'en',
      title: 'English',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'bn',
      title: 'Bengali',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
  ],
});

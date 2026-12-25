// src/sanity/schemaTypes/postType.ts
import { defineType, defineField, defineArrayMember } from 'sanity';
import { BellIcon, BlockquoteIcon, BookIcon, EditIcon, ImageIcon, ImagesIcon } from '@sanity/icons';
import { isUniquePerLanguage } from '../lib/isUniquePerLanguage';

export const postType = defineType({
  type: 'document',
  name: 'post',
  title: 'Post',
  fields: [
    defineField({
      name: 'language',
      type: 'string',
      readOnly: true,
      hidden: true,
    }),
    defineField({
      type: 'string',
      name: 'title',
      title: 'Title',
      validation: (e) => e.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{ type: 'author' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'slug',
      name: 'slug',
      title: 'Slug',
      options: {
        source: 'title',
        isUnique: isUniquePerLanguage,
      },
      validation: (e) => e.required(),
    }),
    defineField({
      type: 'text',
      name: 'description',
      title: 'Description',
      validation: (e) => e.required(),
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'categories' }] })],
    }),
    defineField({
      type: 'datetime',
      name: 'date',
      title: 'Date',
      validation: (e) => e.required(),
    }),
    defineField({
      type: 'array',
      name: 'content',
      title: 'Content',
      validation: (e) => e.required(),
      of: [
        defineArrayMember({
          type: 'block',
          marks: {
            annotations: [
              {
                name: 'endnote',
                type: 'object',
                title: 'Endnote',
                icon: BookIcon,
                fields: [
                  {
                    name: 'note',
                    type: 'text',
                    title: 'Endnote text',
                  },
                ],
              },
            ],
          },
        }),
        // Single full-width / inline image (can be added infinitely anywhere in content)
        defineArrayMember({
          type: 'image',
          icon: ImageIcon,
          options: { hotspot: true },
          fields: [
            {
              name: 'caption',
              type: 'string',
              title: 'Caption',
            },
            {
              name: 'alt',
              type: 'string',
              title: 'Alt text',
              description: 'Important for SEO and accessibility.',
              validation: (Rule) => Rule.required(),
            },
          ],
        }),
        // Multi-image group / gallery block inside the article body
        defineArrayMember({
          type: 'object',
          name: 'imageGallery',
          title: 'Image Gallery',
          icon: ImagesIcon,
          fields: [
            defineField({
              name: 'images',
              title: 'Images',
              type: 'array',
              validation: (Rule) => Rule.required().min(2),
              of: [
                defineArrayMember({
                  type: 'image',
                  options: { hotspot: true },
                  fields: [
                    defineField({
                      name: 'caption',
                      type: 'string',
                      title: 'Caption',
                    }),
                    defineField({
                      name: 'alt',
                      type: 'string',
                      title: 'Alt text',
                      validation: (Rule) => Rule.required(),
                    }),
                  ],
                }),
              ],
            }),
            defineField({
              name: 'layout',
              title: 'Grid Layout',
              type: 'string',
              initialValue: 'grid-2',
              options: {
                list: [
                  { title: '2-Column Grid', value: 'grid-2' },
                  { title: '3-Column Grid', value: 'grid-3' },
                  { title: 'Carousel / Strip', value: 'strip' },
                ],
                layout: 'radio',
              },
            }),
            defineField({
              name: 'caption',
              title: 'Gallery Caption (Optional)',
              type: 'string',
            }),
          ],
          preview: {
            select: {
              images: 'images',
              layout: 'layout',
              caption: 'caption',
            },
            prepare({ images, layout, caption }) {
              const count = Array.isArray(images) ? images.length : 0;
              return {
                title: caption || `Image Gallery (${count} images)`,
                subtitle: `Layout: ${layout || 'grid-2'}`,
                media: images?.[0],
              };
            },
          },
        }),
        defineArrayMember({
          type: 'object',
          name: 'pullQuote',
          title: 'Pull Quote',
          icon: BlockquoteIcon,
          fields: [
            {
              name: 'quote',
              type: 'text',
              title: 'Quote',
            },
          ],
          preview: {
            select: { title: 'quote' },
          },
        }),
        // A block of rallying slogans, e.g. "Long live the Socialist Revolution!"
        defineArrayMember({
          type: 'object',
          name: 'slogans',
          title: 'Slogans',
          icon: BellIcon,
          fields: [
            defineField({
              name: 'items',
              title: 'Slogans',
              description: 'One slogan per entry. They are shown in this order.',
              type: 'array',
              of: [defineArrayMember({ type: 'string' })],
              validation: (Rule) => Rule.required().min(1),
            }),
          ],
          preview: {
            select: { items: 'items' },
            prepare({ items }) {
              const list = Array.isArray(items) ? items : [];
              return {
                title: list[0] || 'Slogans',
                subtitle: `Slogans (${list.length})`,
              };
            },
          },
        }),
        // The sign-off that closes an article, e.g. "Revolutionary Greetings, / <organisation>"
        defineArrayMember({
          type: 'object',
          name: 'salutation',
          title: 'End Salutation',
          icon: EditIcon,
          fields: [
            defineField({
              name: 'greeting',
              title: 'Greeting',
              description: 'For example "Revolutionary Greetings,"',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'signature',
              title: 'Signed by',
              description: 'The person or organisation. Line breaks are kept.',
              type: 'text',
              rows: 3,
            }),
          ],
          preview: {
            select: { title: 'greeting', signature: 'signature' },
            prepare({ title, signature }) {
              return {
                title: title || 'End Salutation',
                subtitle: signature || 'End Salutation',
              };
            },
          },
        }),
      ],
    }),
    defineField({
      type: 'image',
      name: 'mainImage',
      title: 'Main Image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'caption',
          type: 'string',
        }),
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alt text',
        }),
      ],
    }),
    defineField({
      type: 'array',
      name: 'topic',
      title: 'Topic',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'tag' }] })],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      language: 'language',
      slug: 'slug.current',
      media: 'mainImage',
    },
    prepare({ title, language, slug, media }) {
      return {
        title,
        subtitle: `[${(language || 'unassigned').toUpperCase()}] /posts/${slug || ''}`,
        media,
      };
    },
  },
});

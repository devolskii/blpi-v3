import type { StructureResolver } from 'sanity/structure';

import { apiVersion } from './env';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Homepage (English)')
        .id('homepage-en')
        .child(
          S.document()
            .schemaType('homepage')
            .documentId('homepage-en')
            .initialValueTemplate('homepage-en'),
        ),
      S.listItem()
        .title('Homepage (Bengali)')
        .id('homepage-bn')
        .child(
          S.document()
            .schemaType('homepage')
            .documentId('homepage-bn')
            .initialValueTemplate('homepage-bn'),
        ),
      S.divider(),
      S.listItem()
        .title('Posts (English)')
        .schemaType('post')
        .child(
          S.documentList()
            .title('English Posts')
            .filter('_type == "post" && language == "en"')
            .apiVersion(apiVersion),
        ),
      S.listItem()
        .title('Posts (Bengali)')
        .schemaType('post')
        .child(
          S.documentList()
            .title('Bengali Posts')
            .filter('_type == "post" && language == "bn"')
            .apiVersion(apiVersion),
        ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) =>
          !['post', 'homepage', 'translation.metadata'].includes(listItem.getId() || ''),
      ),
    ]);

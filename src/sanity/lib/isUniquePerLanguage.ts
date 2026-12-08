import { SlugValidationContext } from 'sanity';
import { apiVersion } from '../env';

export async function isUniquePerLanguage(
  slug: string,
  context: SlugValidationContext,
): Promise<boolean> {
  const { document, getClient } = context;

  // If language is not yet set, allow validation to pass until plugin populates it
  if (!document?.language) {
    return true;
  }

  const client = getClient({ apiVersion });
  const id = document._id.replace(/^drafts\./, '');

  const query = `!defined(*[
    _type == $type &&
    !(_id in [$draft, $published]) &&
    slug.current == $slug &&
    language == $language
  ][0]._id)`;

  return client.fetch<boolean>(query, {
    type: document._type,
    draft: `drafts.${id}`,
    published: id,
    slug,
    language: document.language,
  });
}

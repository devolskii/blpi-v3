import { defineQuery } from 'next-sanity';

// Card-sized projection of a post, with localized author/category/tag names resolved.
const postCard = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  description,
  date,
  mainImage,
  "author": author->{
    "name": coalesce(name[$locale], name.en),
    image
  },
  "category": categories[0]->title[$locale],
  "topic": topic[0]->title[$locale]
`;

export const HOMEPAGE_QUERY = defineQuery(`
  *[_type == "homepage" && language == $locale][0]{
    topLead{
      kickerOverride,
      mainStory->{${postCard}},
      relatedStories[]->{${postCard}}
    },
    middleCenter{
      primaryFeature->{${postCard}}
    }
  }
`);

export const POST_QUERY = defineQuery(`
  *[_type == "post" && language == $locale && slug.current == $slug][0]{
    ${postCard},
    "categoryIds": categories[]._ref,
    content
  }
`);

// Posts in the same language, ranked by how many categories they share with the current one.
export const RELATED_POSTS_QUERY = defineQuery(`
  *[_type == "post" && language == $locale && _id != $id && defined(slug.current)]
    | order(count((categories[]._ref)[@ in $categoryIds]) desc, date desc)[0...6]{
      ${postCard}
    }
`);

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

import { Fragment } from 'react';
import ArticleFeature from '@/components/ArticleFeature';
import ArticleStrip from '@/components/ArticleStrip';
import CampaignCard from '@/components/CampaignCard';
import FeatureBanner from '@/components/FeatureBanner';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import LeadStory from '@/components/LeadStory';
import OverlayArticle from '@/components/OverlayArticle';
import Sidebar from '@/components/Sidebar';
import SplitFeatures from '@/components/SplitFeatures';
import Divider from '@/components/ui/Divider';
import {
  articleRow,
  centerColumn,
  featureBanner,
  leadStory,
  leftColumn,
  sidebar,
  splitFeatures,
} from '@/data/homepage';
import { getHomepage } from '@/sanity/lib/homepage';

type HomeProps = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: HomeProps) {
  const { locale } = await params;
  const cms = await getHomepage(locale);
  const [recruit, subscribe] = leftColumn.campaigns;

  // Sections not yet filled in Studio keep using the static placeholder data.
  const lead = cms.lead
    ? {
        ...cms.lead,
        kicker: cms.lead.kicker ?? '',
        deck: cms.lead.deck ?? '',
        image: cms.lead.image ?? '',
        date: cms.lead.date ?? '',
        related: cms.lead.related.length ? cms.lead.related : leadStory.related,
      }
    : leadStory;
  const primaryFeature = cms.primaryFeature ?? centerColumn.gramsci;

  return (
    <>
      <Header />
      <main className="mx-auto flex w-full max-w-[1620px] flex-col gap-8 px-5 pb-8 pt-6 md:gap-5 md:px-8 md:pb-6 2xl:gap-[29px] 2xl:px-15 2xl:pt-2.5 min-[1740px]:px-0">
        <div className="flex flex-col gap-6 md:grid md:grid-cols-[minmax(0,218fr)_minmax(0,393fr)_minmax(0,274fr)] md:grid-rows-[auto_1fr] md:gap-x-5 md:gap-y-5 2xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)] 2xl:gap-x-7.5 2xl:gap-y-[29px]">
          <div className="order-1 md:order-none md:col-span-2">
            <LeadStory {...lead} />
            <Divider className="mt-6 max-md:hidden 2xl:mt-3.5" />
          </div>

          <div className="relative min-w-0 max-md:contents md:col-start-3 md:row-span-2 md:row-start-1 md:before:absolute md:before:inset-y-0 md:before:-left-2.5 md:before:w-px md:before:bg-divider 2xl:before:-left-[15px]">
            <Sidebar {...sidebar} />
          </div>

          <div className="flex min-w-0 flex-col gap-5 max-md:contents 2xl:gap-[7px]">
            <CampaignCard {...recruit} className="max-md:order-10" />
            <Divider className="max-md:order-11 2xl:my-0.5" />
            <CampaignCard
              {...subscribe}
              imageClassName="aspect-195/158 2xl:aspect-390/316"
              className="max-md:order-12"
            />
            <Divider className="max-md:order-13 2xl:my-0.5" />
            <OverlayArticle
              {...leftColumn.studentPolitics}
              align="bottom"
              imageClassName="aspect-7/5 md:aspect-218/190 2xl:aspect-390/283"
              titleClassName="md:text-[21px] md:leading-[1.3] 2xl:text-[26px]"
              className="max-md:order-14"
            />
            <Divider className="max-md:order-15 2xl:my-0.5" />
            <OverlayArticle
              {...leftColumn.worldwideSocialism}
              tone="dark"
              imageClassName="aspect-5/7 md:aspect-218/425 2xl:aspect-390/550"
              titleClassName="md:mx-2 md:text-[19.5px] 2xl:text-[29px]"
              className="max-md:order-16"
            />
          </div>

          <div className="relative flex min-w-0 flex-col gap-5 max-md:contents md:before:absolute md:before:inset-y-0 md:before:-left-2.5 md:before:w-px md:before:bg-divider 2xl:gap-[9px] 2xl:before:-left-[15px]">
            <ArticleFeature
              article={primaryFeature}
              layout="split-row"
              imageClassName="aspect-780/433 md:aspect-auto md:h-[218px] 2xl:aspect-780/433 2xl:h-auto"
              className="max-md:order-2"
            />
            <Divider className="max-md:order-3 2xl:my-0.5" />
            <ArticleFeature
              article={centerColumn.electionBulletin}
              layout="split"
              className="max-md:order-4"
            />
            <Divider className="max-md:order-5 2xl:my-0.5" />
            <div className="flex flex-col gap-6 max-md:order-6 md:grid md:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] md:gap-2.5">
              {centerColumn.analysisRow.map((article, index) => (
                <Fragment key={article.href}>
                  {index > 0 && <Divider vertical className="max-md:h-px max-md:w-full" />}
                  <ArticleFeature
                    article={article}
                    imageClassName={index === 0 ? 'aspect-7/5' : 'aspect-14/5'}
                  />
                </Fragment>
              ))}
            </div>
            <Divider className="max-md:order-7 2xl:my-0.5" />
            <OverlayArticle
              {...centerColumn.unitedFront}
              imageClassName="aspect-40/21 md:aspect-393/348 2xl:aspect-780/517"
              titleClassName="max-w-[623px] md:max-w-[390px] md:text-[19px] 2xl:max-w-[623px] 2xl:text-[31px]"
              className="max-md:order-18"
            />
          </div>
        </div>
        <Divider />
        <FeatureBanner {...featureBanner} />
        <Divider />
        <ArticleStrip articles={articleRow} />
        <SplitFeatures articles={splitFeatures} />
      </main>
      <Footer />
    </>
  );
}

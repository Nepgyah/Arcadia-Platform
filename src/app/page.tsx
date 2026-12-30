import { Suspense } from "react";

import MediaRow from "./(homepage)/mediaRow";
import { fetchAnimesAction, fetchGamesAction } from "./(homepage)/actions";
import BasicMediaCardLoading from "@/components/cards/media/basicMediaCard/loading";
import SectionHeader from "@/components/layout/sectionHeader";

import '@/styles/pages/home.scss'
import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";

export default async function Page() {

  const animeListPromise = fetchAnimesAction();
  const gameListPromise = fetchGamesAction()
  const t = await getTranslations();

  return (
    <div id="page-home" className="page-content">
      <GreetingBackground />
      <Suspense fallback={<MediaRowLoading />}>
        <div id="animes">
          <SectionHeader title={t('miru.title')} link={{ href: '/asobu/', text: t('ui.see_more')}} />
          <MediaRow actionPromise={animeListPromise} app="miru"/>
        </div>
      </Suspense>
      <Suspense fallback={<MediaRowLoading />}>
          <div id="games">
            <SectionHeader title={t('asobu.title')}link={{ href: '/asobu/', text: t('ui.see_more')}} />
            <MediaRow actionPromise={gameListPromise} app="asobu" />
          </div>
      </Suspense>
    </div>
  )
}

function MediaRowLoading() {
  return (
    <div className="media-row grid grid--5 grid--gap-md">
      {
        Array.from({ length: 5}).map((_, idx: number) => (
          <BasicMediaCardLoading key={idx} />
        ))
      }
    </div>
  )
}

function GreetingBackground() {
  const time = new Date().getHours()
  const t = useTranslations('feedback.time')
  
  let message = '';

  if (time >= 0 && time < 12) {
        message = t('morning')
    } else {
        message = t('evening')
    }
    return (
      <div id="greeting-image" className="arc-card has-mask">
          <p>{message}</p>
          <div className="mask"></div>
          <img src={`/pages/home/${(time >= 0 && time < 12) ? 'daytime' : 'afternoon'}.jpg`} alt="" />
      </div>
    )
}
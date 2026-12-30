import { MediaCharacter } from "@/types/base"
import { GetAnimeAction, GetAnimeCharactersAction, GetAnimeEpisodesAction } from "../action"
import SectionHeader from "@/components/layout/sectionHeader"
import MainCharacterCard from "@/components/cards/character/mainCharacter"
import SectionCard from "@/components/cards/SectionCard/SectionCard"
import { Quote, Tv2 } from "lucide-react"
import { notFound } from "next/navigation"
import RelationMediaCard from "@/components/cards/media/relationMediaCard"
import { Anime } from "@/types/miru"
import NodeCard from "@/components/cards/media/nodeCard"
import EmptyData from "@/components/data/emptyData"
import { getTranslations } from "next-intl/server"

export default async function Page(
    {
        params
    } : {
        params: Promise<{id: string, slug: string}>
    }
) {
    const { id, slug } = await params
    const t = await getTranslations()

    const characters = await GetAnimeCharactersAction(Number(id))
    const result = await GetAnimeAction(Number(id))
    if (!result) {
        notFound()
    }
    const anime = result.miru.anime

    const episodes = await GetAnimeEpisodesAction(Number(id))
    const latestEpisode = episodes[episodes.length - 1]
    return (
        <div id="page-anime-detail" className="page-spacing">
            <div id="summary-latest">
                <div id="media-summary">
                    <SectionCard
                        title={t('media.description')}
                        icon={Quote}
                        height={200}
                    >
                        <p dangerouslySetInnerHTML={{ __html: anime.summary}}></p>
                    </SectionCard>
                </div>
                <div id="latest">
                    {
                        latestEpisode ?
                            <NodeCard 
                                href="#"
                                imageSrc={latestEpisode.coverImageUrl}
                                label="Latest Episode"
                                title={latestEpisode.title}
                            />
                        :
                            <div className="arc-card">
                                <EmptyData 
                                    icon={Tv2}
                                    title={t('miru.no_episodes')}
                                />
                            </div>
                    }
                </div>
            </div>
            <div id="relations">
                <SectionHeader title={t('miru.anime_flow')} />
                <div id="anime-flow-container">
                    {
                        anime.prequel && 
                        <RelationMediaCard 
                            media={anime.prequel} 
                            relation={t('media.prequel')}
                            link={`/miru/anime/${anime.id}/${anime.slug}`}
                        />
                    }
                    {
                        anime.sequels.map((anime: Anime) => (
                            <RelationMediaCard 
                                key={anime.id} 
                                media={anime} 
                                relation={t('media.sequel')}
                                link={`/miru/anime/${anime.id}/${anime.slug}`}
                            />
                        ))
                    }
                </div>
            </div>
            <div id="main-characters">
                <SectionHeader title={t('media.main_characters')} />
                <div className="container">
                    {
                        characters.filter((node) => node.role == 'Main').map((node: MediaCharacter, idx: number) => (
                            <MainCharacterCard 
                                key={node.character.fullName}
                                character={node.character}
                                role={String(node.role)}
                                jaVoiceActor={node.jaVoiceActor}
                                enVoiceActor={node.enVoiceActor}
                            />
                        ))
                    }
                </div>
            </div>
        </div>
    )
}
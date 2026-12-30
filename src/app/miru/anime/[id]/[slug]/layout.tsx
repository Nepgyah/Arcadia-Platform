import { notFound } from "next/navigation"
import { GetAnimeAction, GetAnimeEpisodesAction } from "./action"

import IconTabButton, { IconTabButtonProps } from "@/components/ui/button/iconTabButton";
import { BarChart3, Info, Users } from "lucide-react";
import GetFranchiseAction from "@/actions/franchise/getFranchiseAction";
import SectionHeader from "@/components/layout/sectionHeader";
import StatCard from "@/components/cards/StatCard/StatCard";
import FranchiseCard from "@/components/cards/FranchiseCard/FranchiseCard";
import StatText from "@/components/data/StatText/StatText";
import { Company } from "@/types/base";

import { UrlNode } from "@/types/misc";
import QuickAccessSetter from "@/components/quickAccessSetter";
import { getTranslations } from "next-intl/server";
import { BackgroundSetter } from "@/components/backgroundImage";

import "@/styles/layout/_media-details.scss";
import "@/styles/pages/miru/detail.scss";

export default async function Layout(
    {
        children, params
    } : {
        children: React.ReactNode,
        params: Promise<{id: string, slug: string}>
    }
) {
    const { id, slug } = await params
    const result = await GetAnimeAction(Number(id))
    
    if (!result) {
        notFound()
    }
    const t = await getTranslations()
    const anime = result.miru.anime

    let franchisePromise = null
    if (anime.franchise) {
        franchisePromise = GetFranchiseAction(anime.franchise.id)
    }
    const MiruQuickAccess: UrlNode[] = [
        {
            label: t('media.overview'),
            href: `/miru/anime/${anime.id}/${anime.slug}/overview`,
            icon: 'info'
        },
        {
            label: t('media.characters'),
            href: `/miru/anime/${anime.id}/${anime.slug}/characters`,
            icon: 'characters'
        },
    ]

    return (
        <div id="layout-anime-details" className="media-details page-spacing">
            <QuickAccessSetter title={anime.title} urls={MiruQuickAccess} />
            <BackgroundSetter src={anime.bgImageUrl != null ? anime.bgImageUrl : ''} />
            <div id="header">
                <div id="media-banner" className="has-mask arc-card">
                    <img src={anime?.bannerImageUrl} />
                    <div className="mask mask--gradient"></div>
                    <div id="media-banner__text">
                        <p id="media-banner__main-title">{anime?.title}</p>
                        <p id="media-banner__sub-title">{anime?.titleNative}</p>
                    </div>
                </div>
                <div id="franchise">
                    <FranchiseCard franchisePromise={franchisePromise} />
                </div>
            </div>
            <div id="sub-header">
                <div id="quick-controls" className="arc-card">
                   {t('feedback.not_implemented')}
                </div>
                <div id="stats">
                    <StatCard 
                        label={t('data.rank.arcadia')}
                        value={`Users: ${t('data.n/a')}\nRating: ${t('data.n/a')}`}
                        icon={<Users />}
                        opacity={.25}
                        notes={`${t('data.last_updated')}: ${t('data.n/a')}`}
                    />
                    <StatCard 
                        label={t('data.rank.anilist')}
                        value={anime.anilistData ? `${t('media.score')}: ${anime.anilistData.rankScore}\n${t('media.popularity')}: ${anime.anilistData.rankPopular}`: 'No rank found'}
                        icon={<img src={'/assets/partner-logos/anilist-logo.svg'} />}
                        opacity={.5}
                        notes={`${t('data.last_updated')}: ${t('data.n/a')}`}
                    />
                    <StatCard 
                        label={t('data.rank.mal')}
                        value={anime.malData ? `${t('media.score')} ${anime.malData?.rankScore}\n${t('media.popularity')}: ${anime.malData?.rankPopular}` : 'No rank found'}
                        icon={<img src={'/assets/partner-logos/mal-logo.svg'} />}
                        opacity={.5}
                        notes={`${t('data.last_updated')}: ${t('data.n/a')}`}
                    />
                </div>
            </div>
            <div id="media-layout">

                <div id="media-sidebar">
                    <div id="misc-information">
                        <SectionHeader title={t('media.metadata')}  />
                        <div className="media-details__list">
                            <StatText label={t('media.type')} value={anime.type} />
                            <StatText label={t('media.season')} value={anime.season} />
                            <StatText label={t('media.rating')} value={anime.rating} />
                            <StatText label={t('data.start_date')} value={anime.airingStartDate} />
                            <StatText label={t('data.end_date')} value={anime.airingEndDate} />
                        </div>
                    </div>
                    <div id="production">
                        <SectionHeader title={t('media.production')}  />
                        <div className="media-details__list">
                            {
                                anime.producer.map((producer: Company) => (
                                    <p key={producer.id}>{producer.name}</p>
                                ))
                            }
                        </div>
                    </div>
                    <div id="studios">
                        <SectionHeader title={t('media.studios')} />
                        <div className="media-details__list">
                            {
                                anime.studio.map((studio: Company) => (
                                    <p key={studio.id}>{studio.name}</p>
                                ))
                            }
                        </div>
                    </div>
                </div>
                <div id="media-content">
                    <div id="media-tabs">
                        {
                            animeDetailLinks.map((link: Omit<IconTabButtonProps, 'app'>, idx: number) => (
                                <IconTabButton 
                                    key={link.label}
                                    app="miru"
                                    label={t(`media.${link.label}`)}
                                    href={`/miru/anime/${anime?.id}/${anime?.slug}/${link.href}`}
                                    icon={link.icon}
                                />
                            ))
                        }
                    </div>
                    <div id="media-children">
                        {children}

                    </div>
                </div>
            </div>
        </div>
    )
}

const animeDetailLinks: Omit<IconTabButtonProps, 'app'>[] = [
    {
        label: 'overview',
        href: 'overview',
        icon: <Info />
    },
    {
        label: 'characters',
        href: 'characters',
        icon: <Users />
    },
    {
        label: 'stats',
        href: 'stats',
        icon: <BarChart3 />
    }
]
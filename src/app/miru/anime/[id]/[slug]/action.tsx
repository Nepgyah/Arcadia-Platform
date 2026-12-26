import { arcadiaAPI } from "@/lib/api/baseAPI";
import { Character, MediaCharacter } from "@/types/base";
import { Media } from "@/types/media";
import { Anime, AnimeEpisode } from "@/types/miru";

interface GetAnimeResponse {
    miru: {
        anime: Anime
    }
}
export async function GetAnimeAction(animeID: number) {
    const query = `
        query ($animeID: Int!) {
            miru {
                anime(pk: $animeID) {
                    id,
                    title,
                    titleNative,
                    summary,
                    status,
                    slug,
                    type,
                    season,
                    rating,
                    bgImageUrl,
                    bannerImageUrl,
                     producer {
                        id,
                        name
                    },
                    studio {
                        id,
                        name
                    },
                    franchise { id },
                    anilistData {
                        rankScore,
                        rankPopular
                    },
                    malData {
                        rankScore,
                        rankPopular,
                    },
                    users,
                    rating,
                    prequel {
                        id,
                        slug,
                        title,
                        coverImageUrl,
                        bannerImageUrl
                    },
                    sequels {
                        id,
                        slug,
                        title,
                        coverImageUrl,
                        bannerImageUrl
                    }
                }
            }
        }
    `
    const variables = { animeID: animeID }

    const response = await arcadiaAPI.GRAPHQL<GetAnimeResponse | null>(query, variables)
    return response
}

interface GetAnimeCharactersResponse {
    miru: {
        anime: {
            cast: MediaCharacter[]
        }
    }
}

export async function GetAnimeCharactersAction(animeID: number) : Promise<MediaCharacter[] | []> {
    const query = `
        query ($animeID: Int!) {
            miru {
                anime(pk: $animeID) {
                    cast {
                        character {
                            id,
                            slug,
                            firstName,
                            lastName,
                            fullName,
                            nicknames,
                            coverImageUrl,
                            quote
                        },
                        role,
                        enVoiceActor {
                            id,
                            slug,
                            coverImageUrl,
                            fullName
                        },
                        jaVoiceActor {
                            id,
                            slug,
                            coverImageUrl,
                            fullName
                        }
                    }
                }
            }
        }
    `
    const variables = { animeID: animeID }

    const response = await arcadiaAPI.GRAPHQL<GetAnimeCharactersResponse | null>(query, variables)
    return response?.miru.anime.cast ?? []
}

interface GetAnimeEpisodesResponse {
    miru: {
        anime: {
            episodes: AnimeEpisode[]
        }
    }
}

export async function GetAnimeEpisodesAction(animeID: number) : Promise<AnimeEpisode[] | []> {
    const query = `
        query ($animeID: Int!) {
            miru {
                anime(pk: $animeID) {
                    episodes {
                        id,
                        number,
                        title,
                        description,
                        coverImageUrl,
                        url
                    }
                }
            }
        }
    `
    const variables = { animeID: animeID }

    const response = await arcadiaAPI.GRAPHQL<GetAnimeEpisodesResponse | null>(query, variables)
    return response?.miru.anime.episodes ?? []
}
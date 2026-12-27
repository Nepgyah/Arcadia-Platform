import BaseCharacterCard from "@/components/cards/character/basicCharacter/BaseCharacter"
import { GetAnimeCharactersAction } from "../action"
import { MediaCharacter } from "@/types/base"

import "@/styles/pages/miru/characters.scss"

export default async function Page(
    {
        params
    } : {
        params: Promise<{id: string, slug: string}>
    }
) {
    const { id, slug } = await params
    const characters = await GetAnimeCharactersAction(Number(id))

    return (
        <div id="page-anime-characters" className="page-spacing">
            <div className="container">
                {
                    characters.map((node: MediaCharacter) => (
                        <BaseCharacterCard
                            key={node.character.fullName}
                            character={node.character}
                            voiceActor={node.jaVoiceActor}
                            role={String(node.role)}
                        />
                    ))
                }
            </div>
        </div>
    )
}
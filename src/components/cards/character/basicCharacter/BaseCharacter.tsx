import { Character, VoiceActor } from "@/types/base"

interface Props {
    character: Character,
    voiceActor: VoiceActor
}
export default function BaseCharacter(props: Props) {

    return (
        <div className="base-character arc-card">
            <div className="base-character__character">

            </div>
            <div className="base-character__text">

            </div>
            <div className="base-character__voice-actor">
                
            </div>
        </div>
    )
}
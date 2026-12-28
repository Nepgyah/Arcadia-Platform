import { Character, VoiceActor } from "@/types/base"
import "../character.scss"

interface Props {
    character: Character,
    voiceActor: VoiceActor | null,
    role: string
}

export default function BaseCharacterCard(props: Props) {

    return (
        <div className="base-character arc-card">
            <div className="base-character__image">
                <img src={props.character.coverImageUrl} alt="" />
            </div>
            <div className="base-character__text">
                <div className="base-character__identity">
                    <p>{props.character.fullName}</p>
                    <p>{props.role}</p>
                </div>
                <div className="base-character__voice-actor">
                    <p><span>VA: </span>{props.voiceActor?.fullName}</p>
                </div>
            </div>
        </div>
    )
}
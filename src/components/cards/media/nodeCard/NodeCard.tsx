import { Media } from "@/types/media";
import Link from "next/link";

import './style.scss';

/**
 * Base card component to display related nodes to media (i.e: episode)
 *
 * @param href - Link to media node
 * @param imageSrc - Image source
 * @param label - Type of media node
 * @param title - Name of the node
 * @example
 * <UserCard username="Alex" isOnline={true} />
 */

interface Props {
    href: string,
    imageSrc: string,
    label: string,
    title: string
}

export default function NodeCard(props: Props) {

    return (
        <Link href={props.href}>
            <div className="node-card has-mask arc-card on-hover on-hover--grow">
                <img src={props.imageSrc} alt="" />
                <div className="mask"></div>
                <div className="node-card__text">
                    <p className="node-card__label">{props.label}</p>
                    <p className="node-card__title">{props.title}</p>
                </div>
            </div>
        </Link>
    )
}
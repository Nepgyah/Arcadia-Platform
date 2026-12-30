'use client';

import { useBackground } from "@/providers/backgroundProvider";
import { useEffect } from "react";

export default function PageContentBackground() {
    const { imageSrc } = useBackground()

    return (
        <div id="page-content-background">
            <div id="page-content-background-mask"></div>
            {
                imageSrc != '' && <img src={imageSrc} />
            }
        </div>
    )
}

export function BackgroundSetter({src}:{src: string}) {
    const { setImageSrc } = useBackground()

    useEffect(() => {
        setImageSrc(src)

        return () => {
            setImageSrc('')
        }
    }, [src, setImageSrc])
    
    return null
}
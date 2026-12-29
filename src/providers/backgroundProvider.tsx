import { createContext, ReactNode, useContext, useState } from "react";

interface props {
    imageSrc: string;
    setImageSrc: (src: string) => void;
}

const BackgroundContext = createContext<props | null>(null)

export const useBackground = () => {
    const context = useContext(BackgroundContext)

    if (!context) {
        throw new Error('useBackground must be used within BackgroundProvider')
    }

    return context
}

export function BackgroundProvider({children}:{children: ReactNode}) {

    const [imageSrc, setImageSrc] = useState<string>('')
    
    return (
        <BackgroundContext.Provider value={{ imageSrc: imageSrc, setImageSrc: setImageSrc}}>
            {children}
        </BackgroundContext.Provider>
    )
}
import { createContext, ReactNode, useContext } from "react";

const BackgroundContext = createContext<string | null>(null)

export const useBackground = () => {
    const context = useContext(BackgroundContext)

    if (!context) {
        throw new Error('useBackground must be used within MediaProvider')
    }

    return context
}

export function BackgroundProvider({children}:{children: ReactNode}) {
    return (
        <BackgroundContext.Provider value={null}>
            {children}
        </BackgroundContext.Provider>
    )
}
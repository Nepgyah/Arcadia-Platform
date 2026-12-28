import { UrlNode } from "@/types/misc";
import { createContext, useContext, useState } from "react";

interface QuickAccessProps {
    title: string;
    setTitle: (title: string) => void;
    urls: UrlNode[];
    setUrls: (urls: UrlNode[]) => void;
}

const QuickAccessContext = createContext<QuickAccessProps | null>(null)

export const useQuickAccess = () => {
    const context = useContext(QuickAccessContext)

    if (!context) {
        throw new Error('useQuickAccess must be used within QuickAccessProvider')
    }

    return context
}

export function QuickAccessProvider({children}:{children: React.ReactNode}) {

    const [title, setTitle] = useState<string>('')

    const [urls, setUrls] = useState<UrlNode[]>([])
    return (
        <QuickAccessContext.Provider value={{ 
            title: title,
            setTitle: setTitle,
            urls: urls, 
            setUrls: setUrls
        }}>
            {children}
        </QuickAccessContext.Provider>
    )
}
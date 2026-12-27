import { URLItem, UrlNode } from "@/types/misc";
import { createContext, useContext, useState } from "react";

interface QuickActionsProps {
    title: string;
    setTitle: (title: string) => void;
    urlList: UrlNode[];
    setUrlList: (urls: UrlNode[]) => void;
}

const QuickActionsContext = createContext<QuickActionsProps | null>(null)

export const useQuickActions = () => {
    const context = useContext(QuickActionsContext)

    if (!context) {
        throw new Error('useQuickActions must be used within QuickActionsProvider')
    }

    return context
}

export function QuickActionsProvider({children}:{children: React.ReactNode}) {

    const [title, setTitle] = useState<string>('')

    const [urlList, setUrlList] = useState<UrlNode[]>([])
    return (
        <QuickActionsContext.Provider value={{ 
            title: title,
            setTitle: setTitle,
            urlList: urlList, 
            setUrlList: setUrlList
        }}>
            {children}
        </QuickActionsContext.Provider>
    )
}
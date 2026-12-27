import { URLItem } from "@/types/misc";
import { createContext, useContext, useState } from "react";

interface QuickActionsProps {
    urlList: URLItem[],
    setUrlList: (urls: URLItem[]) => void;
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

    const [urlList, setUrlList] = useState<URLItem[]>([])
    return (
        <QuickActionsContext.Provider value={{ urlList: urlList, setUrlList: setUrlList}}>
            {children}
        </QuickActionsContext.Provider>
    )
}
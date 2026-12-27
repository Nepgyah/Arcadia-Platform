'use client';

import { usePathname } from "next/navigation";

import { MainURL } from "@/lib/data/urls";
import { UrlNode } from "@/types/misc";
import { Theme, useBreakpointValue, useMediaQuery } from "@chakra-ui/react";
import MobileNavigation from "../layout/navigation/mobileNavigation";
import SideNavigation from "../layout/navigation/sideNavigation";
import TopNavigation from "../layout/navigation/topNavigation";
import { QuickAccessProvider } from "@/providers/quickAccessProvider";


export default function LayoutWrapper({children}:{children:React.ReactNode}) {

    const [isMobile] = useMediaQuery(["(max-width: 1200px)"]);
    const pathname = usePathname()

    const getURLs = () : UrlNode[] => {
        if (pathname.startsWith('/miru')) return []
        else return MainURL
    }

    const currentURLs = getURLs()

    return (
        <Theme colorPalette={'arcadia'}>
            <QuickAccessProvider>
                {
                    isMobile ?
                    <div id="mobile-layout">
                        <MobileNavigation urlSet={currentURLs} />
                        <div id="page-content">
                            {children}
                        </div>
                    </div>
                    :

                    <div id="desktop-layout">
                        <SideNavigation urlSet={currentURLs} />
                        <div id="inner-layout">
                            <TopNavigation />
                            <div id="page-content">
                                <div id="content-wrapper">
                                    {children}
                                </div>
                            </div>
                        </div>
                    </div>
                }
            </QuickAccessProvider>
        </Theme>
    )
}
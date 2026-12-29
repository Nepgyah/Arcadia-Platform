'use client';

import { usePathname } from "next/navigation";
import { useMediaQuery, Theme } from "@chakra-ui/react";

import { MainURL, MiruUrls } from "@/lib/data/urls";
import { UrlNode } from "@/types/misc";

import MobileNavigation from "../layout/navigation/mobileNavigation";
import SideNavigation from "../layout/navigation/sideNavigation";
import TopNavigation from "../layout/navigation/topNavigation";
import PageContentBackground from "../backgroundImage";

export default function LayoutContent({ children }: { children: React.ReactNode }) {

    const [isMobile] = useMediaQuery(["(max-width: 1200px)"]);
    const pathname = usePathname();

    const getURLs = (): UrlNode[] => {
        if (pathname.startsWith('/miru')) return MiruUrls;
        return MainURL;
    };

    const currentURLs = getURLs();

    return (
        <>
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
                            <PageContentBackground />
                            <div id="content-wrapper">
                                {children}
                            </div>
                        </div>
                    </div>
                </div>
            }
        </>
    );
}
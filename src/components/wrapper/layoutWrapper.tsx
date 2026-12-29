'use client';

import { Suspense } from "react";
import { Theme } from "@chakra-ui/react";
import { QuickAccessProvider } from "@/providers/quickAccessProvider";
import LayoutContent from "./layoutContent";
import { BackgroundProvider } from "@/providers/backgroundProvider";

export default function LayoutWrapper({
    children
}: {
    children: React.ReactNode
}) {

    return (
        <Theme colorPalette="arcadia">
            <QuickAccessProvider>
                <Suspense fallback={null}>
                    <BackgroundProvider>
                        <LayoutContent>
                            {children}
                        </LayoutContent>
                    </BackgroundProvider>
                </Suspense>
            </QuickAccessProvider>
        </Theme>
    );
}
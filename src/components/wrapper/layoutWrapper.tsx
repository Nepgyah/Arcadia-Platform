'use client';

import { Suspense } from "react";
import { Theme } from "@chakra-ui/react";
import { QuickAccessProvider } from "@/providers/quickAccessProvider";
import LayoutContent from "./layoutContent";

export default function LayoutWrapper({
    children
}: {
    children: React.ReactNode
}) {

    return (
        <Theme colorPalette="arcadia">
            <QuickAccessProvider>
                <Suspense fallback={null}>
                    <LayoutContent>
                        {children}
                    </LayoutContent>
                </Suspense>
            </QuickAccessProvider>
        </Theme>
    );
}
'use client';

import LinkButton from "@/components/ui/button/linkButton";
import { useQuickAccess } from "@/providers/quickAccessProvider";
import { UrlNode } from "@/types/misc";
import { useTranslations } from "next-intl";

export default function QuickAccess() {
    const t = useTranslations()

    const {
        title,
        urls
    } = useQuickAccess()
    return (
        <div id="nav-quick-access">
            {
                urls.length > 0 &&
                <>
                    <p id="nav-quick-access__label">{t('nav.quick_access')}</p>
                    <p id="nav-quick-access__title">{title}</p>
                    <div id="nav-quick-access__links">
                        {
                            urls.map((node: UrlNode, idx: number) => (
                                <LinkButton 
                                    key={idx}
                                    label={node.label}
                                    href={node.href}
                                    icon={node.icon}
                                />
                            ))
                        }
                    </div>
                </>
            }
        </div>
    )
}
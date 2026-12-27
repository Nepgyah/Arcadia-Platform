'use client';

import { useQuickAccess } from "@/providers/quickAccessProvider";

export default function QuickAccess() {

    const {
        title,
        urls
    } = useQuickAccess()
    return (
        <div id="nav-quick-access">
            {
                urls.length > 0 &&
                <>
                    <p id="nav-quick-access__title">{title}</p>
                    <div id="nav-quick-access__links">

                    </div>
                </>
            }
        </div>
    )
}
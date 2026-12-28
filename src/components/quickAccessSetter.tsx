'use client';

import { useQuickAccess } from "@/providers/quickAccessProvider";
import { UrlNode } from "@/types/misc";
import { useEffect } from "react";

interface props {
    title: string,
    urls: UrlNode[]
}
export default function QuickAccessSetter(props: props) {
    const {
        setTitle,
        setUrls
    } = useQuickAccess()

    useEffect(() => {
        setTitle(props.title);
        setUrls(props.urls);

        return () => {
            setTitle("");
            setUrls([]);
        };
    }, [props.title, props.urls, setTitle, setUrls]);

    return null
}
import { UrlNode } from "@/types/misc";
import { BookBookmark, GamepadIcon, Home, Tv } from "lucide-react";

export const MainURL: UrlNode[] = [
    {
        label: 'Home',
        href: '/',
        icon: 'home'
    },
    {
        label: 'Miru',
        href: '/miru',
        icon: 'miru'
    },
    {
        label: 'Asobu',
        href: '/asobu',
        icon: 'asobu'
    },
]

export const MiruUrls: UrlNode[] = [
    {
        label: 'Miru Home',
        href: '/miru/home',
        icon: 'miru'
    },
]
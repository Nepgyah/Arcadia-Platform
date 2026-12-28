import { Gamepad2, Home, Info, Settings, Star, Tv, Users, Users2 } from "lucide-react";

export const iconMap = {
    home: Home,
    info: Info,
    users: Users,
    star: Star,
    settings: Settings,

    overview: Info,
    miru: Tv,
    asobu: Gamepad2,
    characters: Users2
} as const;
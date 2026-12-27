import { iconMap } from "@/lib/iconMap";
import { UrlNode } from "@/types/misc";
import { Button } from "@chakra-ui/react";
import { LucideIcon } from "lucide-react";
import Link from "next/link";

export default function LinkButton(props: UrlNode) {
    const Icon = iconMap[props.icon as keyof typeof iconMap];
    
    return (
        <Button asChild variant={'ghost'}>
            <Link href={props.href}>
                <Icon />
                {props.label}
            </Link>
        </Button>
    )
}
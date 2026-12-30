'use server';

import { LocaleType } from "@/types/arcadia";
import { cookies } from "next/headers";

export default async function SetLocaleAction(locale: LocaleType) {
    const store = await cookies();
    store.set('locale', locale)

    return null
}
import { redirect } from "next/navigation";


export default async function DefaultPage(
    {
        params
    } : {
        params: Promise<{id: string, slug: string}>
    }
) {
    const { id, slug } = await params

    redirect(`/miru/anime/${id}/${slug}/overview`)
}
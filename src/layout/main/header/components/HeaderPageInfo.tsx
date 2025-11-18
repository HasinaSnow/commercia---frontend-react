import { useMatches } from "react-router";

export function HeaderPageInfo() {
    const matches = useMatches();
    const pageInfo = [...matches].reverse().find((m) => m.handle)?.handle as
    | { title?: string; description?: string }
    | undefined;

    if(!pageInfo) return null

    return <div>
        <h2 className="text-lg font-bold line-clamp-1">{pageInfo.title} blejlk</h2>
        <p className="text-sm hidden md:block font-light text-muted-foreground">{pageInfo.description}</p>
    </div>
}
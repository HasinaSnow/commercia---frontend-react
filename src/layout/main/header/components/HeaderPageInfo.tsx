import { useMatches } from "react-router";

export function HeaderPageInfo() {
    const matches = useMatches();
    const pageInfo = [...matches].reverse().find((m) => m.handle)?.handle as
    | { title?: string; description?: string }
    | undefined;

    if(!pageInfo) return null

    return <div>
        <h2 className="text-lg font-bold">{pageInfo.title}</h2>
        <p className="text-sm font-light text-muted-foreground">{pageInfo.description}</p>
    </div>
}
import { useMatches } from "react-router";

export function HeaderTitleSection() {
    const matches = useMatches();
    const pageInfo = [...matches].reverse().find((m) => m.handle)?.handle as
    | { title?: string; description?: string }
    | undefined;

    if(!pageInfo) return null
    console.log('render header title section')

    return <div>
        <h2 className="text-lg font-bold">{pageInfo.title}</h2>
        <p className="text-sm font-light text-muted-foreground">{pageInfo.description}</p>
    </div>
}
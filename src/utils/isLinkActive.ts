export function isLinkActive(path: string, urlPath: string) {
    return urlPath.split('/').includes(path)
}
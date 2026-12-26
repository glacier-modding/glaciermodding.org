import { useEffect, useState } from "react"
import versionData from "../../tool-versions.json"

// Returns the tag of a repo's latest GitHub release (a glacier-modding repo unless owner is given). Starts with the
// version saved in tool-versions.json at build time, then replaces it with the one GitHub gives when the page loads.
export default function useLatestVersion(repo, owner = "glacier-modding") {
    const [version, setVersion] = useState(versionData[repo])

    useEffect(() => {
        let cancelled = false
        fetch(`https://api.github.com/repos/${owner}/${repo}/releases/latest`)
            .then((response) => (response.ok ? response.json() : null))
            .then((data) => {
                if (!cancelled && data && data.tag_name) {
                    setVersion(data.tag_name)
                }
            })
            .catch(() => {})
        return () => {
            cancelled = true
        }
    }, [repo, owner])

    return version
}

import React from "react"
import Layout from "@theme/Layout"
import IconExternalLink from "@theme/Icon/ExternalLink"
import useLatestVersion from "../components/useLatestVersion"

const releases = "https://github.com/atampy25/glacierkit/releases"

export default function GlacierKit() {
    const version = useLatestVersion("glacierkit", "atampy25")
    // The release files are named after the version, so link to them once it's known
    const asset = (name) =>
        version ? `${releases}/download/${version}/GlacierKit_${version}_${name}` : `${releases}/latest`
    return (
        <Layout
            title="GlacierKit"
            description="GlacierKit is an integrated modding tool for the HITMAN World of Assassination trilogy and 007 First Light."
        >
            <header className="hero hero--primary">
                <div className="container">
                    <h1 className="hero__title" style={{ marginBottom: "0px" }}>
                        GlacierKit
                    </h1>
                    <p
                        className="hero__subtitle"
                        style={{ fontSize: "18px", marginTop: "0px" }}
                    >
                        Author: Atampy26
                    </p>
                    <p className="hero__subtitle">
                        GlacierKit is an integrated modding tool for the HITMAN World of Assassination trilogy and
                        007 First Light: browse and extract the game's files, and edit entities, patches, repository and
                        unlockables files for your mods.
                    </p>
                    <div className="dropdown dropdown--hoverable">
                        <button className="button button--secondary">
                            Download latest {version}
                        </button>
                        <ul className="dropdown__menu">
                            <li>
                                <a className="dropdown__link" href={asset("x64_en-US.msi.zip")}>
                                    Windows
                                </a>
                            </li>
                            <li>
                                <a className="dropdown__link" href={asset("amd64.AppImage.tar.gz")}>
                                    Linux
                                </a>
                            </li>
                        </ul>
                    </div>
                    <span className="margin-horiz--sm"></span>
                    <a
                        href="/docs/modding/hitman/tools/glacierkit"
                        className="button button--info"
                    >
                        How to use
                    </a>
                    <div className="margin-vert--sm">
                        <a
                            href="https://github.com/atampy25/glacierkit"
                            className="button button--info"
                            target="_blank"
                        >
                            Source code
                            <IconExternalLink />
                        </a>
                    </div>
                </div>
            </header>
        </Layout>
    )
}

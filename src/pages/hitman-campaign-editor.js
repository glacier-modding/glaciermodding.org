import React from "react"
import Layout from "@theme/Layout"
import IconExternalLink from "@theme/Icon/ExternalLink"
import useLatestVersion from "../components/useLatestVersion"

const releases = "https://github.com/dbierek/HitmanCampaignEditor/releases"

export default function HitmanCampaignEditor() {
    const version = useLatestVersion("HitmanCampaignEditor", "dbierek")
    // The release files are named after the version, so link to them once it's known
    const asset = (name) =>
        version
            ? `${releases}/download/${version}/Hitman.Campaign.Editor_${version}_${name}`
            : `${releases}/latest`
    return (
        <Layout
            title="Hitman Campaign Editor"
            description="Hitman Campaign Editor is a visual editor for custom campaigns in HITMAN World of Assassination."
        >
            <header className="hero hero--primary">
                <div className="container">
                    <h1 className="hero__title" style={{ marginBottom: "0px" }}>
                        Hitman Campaign Editor
                    </h1>
                    <p
                        className="hero__subtitle"
                        style={{ fontSize: "18px", marginTop: "0px" }}
                    >
                        Author: AtomicForce
                    </p>
                    <p className="hero__subtitle">
                        Hitman Campaign Editor shows the campaigns, missions, destinations, challenges and mastery of a
                        mod like the game's menus do, and lets you edit them there, along with cutscenes, dialogue and music. It writes the changes to all the
                        files that need them, including the Peacock plugin.
                    </p>
                    <div className="dropdown dropdown--hoverable">
                        <button className="button button--secondary">
                            Download latest {version}
                        </button>
                        <ul className="dropdown__menu">
                            <li>
                                <a className="dropdown__link" href={asset("x64-setup.exe")}>
                                    Windows
                                </a>
                            </li>
                            <li>
                                <a className="dropdown__link" href={asset("amd64.AppImage")}>
                                    Linux
                                </a>
                            </li>
                            <li>
                                <a className="dropdown__link" href={asset("universal.dmg")}>
                                    MacOS
                                </a>
                            </li>
                        </ul>
                    </div>
                    <span className="margin-horiz--sm"></span>
                    <a
                        href="/docs/modding/hitman/tools/hitman_campaign_editor"
                        className="button button--info"
                    >
                        How to use
                    </a>
                    <div className="margin-vert--sm">
                        <a
                            href="https://github.com/dbierek/HitmanCampaignEditor"
                            className="button button--info"
                            target="_blank"
                        >
                            Source code
                            <IconExternalLink />
                        </a>
                    </div>
                </div>
            </header>
            <main>
                <div className="container margin-vert--lg">
                    <img src="/img/hitman_campaign_editor/mission.jpg" />
                </div>
            </main>
        </Layout>
    )
}

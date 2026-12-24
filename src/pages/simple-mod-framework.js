import React from "react"
import Layout from "@theme/Layout"
import IconExternalLink from "@theme/Icon/ExternalLink"
import useLatestVersion from "../components/useLatestVersion"

export default function SimpleModFramework() {
    const version = useLatestVersion("simple-mod-framework", "atampy25")
    return (
        <Layout
            title="Simple Mod Framework"
            description="Simple Mod Framework installs mods for HITMAN World of Assassination, and builds them from their source files."
        >
            <header className="hero hero--primary">
                <div className="container">
                    <h1 className="hero__title" style={{ marginBottom: "0px" }}>
                        Simple Mod Framework
                    </h1>
                    <p
                        className="hero__subtitle"
                        style={{ fontSize: "18px", marginTop: "0px" }}
                    >
                        Author: Atampy26
                    </p>
                    <p className="hero__subtitle">
                        Simple Mod Framework (SMF) is the mod manager for HITMAN World of Assassination. It installs mods,
                        and builds them from their source files so that they work together.
                    </p>
                    <div className="dropdown dropdown--hoverable">
                        <button className="button button--secondary">
                            Download latest {version}
                        </button>
                        <ul className="dropdown__menu">
                            <li>
                                <a
                                    className="dropdown__link"
                                    href="https://github.com/atampy25/simple-mod-framework/releases/latest/download/Release.zip"
                                >
                                    Windows
                                </a>
                            </li>
                            <li>
                                <a
                                    className="dropdown__link"
                                    href="https://github.com/hitman-rs/simple-mod-framework/releases/latest"
                                >
                                    Version 3 beta (Windows and Linux)
                                </a>
                            </li>
                        </ul>
                    </div>
                    <span className="margin-horiz--sm"></span>
                    <a
                        href="/docs/modding/hitman/tools/simple_mod_framework"
                        className="button button--info"
                    >
                        How to use
                    </a>
                    <div className="margin-vert--sm">
                        <a
                            href="https://github.com/atampy25/simple-mod-framework"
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

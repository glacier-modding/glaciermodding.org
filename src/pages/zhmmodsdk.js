import React from "react"
import Layout from "@theme/Layout"
import IconExternalLink from "@theme/Icon/ExternalLink"
import useLatestVersion from "../components/useLatestVersion"

export default function ZHMModSDK() {
    const version = useLatestVersion("ZHMModSDK", "OrfeasZ")
    return (
        <Layout
            title="ZHMModSDK"
            description="ZHMModSDK is a mod loader and modding SDK for HITMAN World of Assassination."
        >
            <header className="hero hero--primary">
                <div className="container">
                    <h1 className="hero__title" style={{ marginBottom: "0px" }}>
                        ZHMModSDK
                    </h1>
                    <p
                        className="hero__subtitle"
                        style={{ fontSize: "18px", marginTop: "0px" }}
                    >
                        Author: OrfeasZ
                    </p>
                    <p className="hero__subtitle">
                        ZHMModSDK is a mod loader and modding SDK for HITMAN World of Assassination. It comes with mods to
                        edit the running level, fly a free camera, spawn props and characters, and more.
                    </p>
                    <div className="dropdown dropdown--hoverable">
                        <button className="button button--secondary">
                            Download latest {version}
                        </button>
                        <ul className="dropdown__menu">
                            <li>
                                <a
                                    className="dropdown__link"
                                    href="https://github.com/OrfeasZ/ZHMModSDK/releases/latest/download/ZHMModSDK-Release.zip"
                                >
                                    Windows
                                </a>
                            </li>
                        </ul>
                    </div>
                    <span className="margin-horiz--sm"></span>
                    <a
                        href="/docs/modding/hitman/tools/zhmmodsdk"
                        className="button button--info"
                    >
                        How to use
                    </a>
                    <div className="margin-vert--sm">
                        <a
                            href="https://github.com/OrfeasZ/ZHMModSDK"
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

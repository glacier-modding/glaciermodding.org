import React from "react"
import Layout from "@theme/Layout"
import IconExternalLink from "@theme/Icon/ExternalLink"
import useLatestVersion from "../components/useLatestVersion"

const formats = [
    { extension: ".prim", description: "Standard RenderPrimitive", canImport: true, canExport: true },
    { extension: ".weightedprim", description: "Weighted RenderPrimitive", canImport: true, canExport: true },
    { extension: ".linkedprim", description: "Linked RenderPrimitive", canImport: true, canExport: false },
    { extension: ".borg", description: "AnimationBoneData", canImport: true, canExport: false },
    { extension: ".aloc", description: "Physics", canImport: true, canExport: true },
    { extension: ".mjba", description: "MorphemeJointBoneAnimationData", canImport: true, canExport: true },
    { extension: ".mrtr", description: "MorphemeRuntimeRig", canImport: false, canExport: false },
    { extension: ".vtxd", description: "VertexData", canImport: false, canExport: false },
]

export default function IoSceneGlacier() {
    const addonVersion = useLatestVersion("io_scene_glacier")
    return (
        <Layout
            title="Glacier 2 Blender Add-on"
            description="The Glacier 2 Blender Add-on allows importing and exporting various Glacier 2 file formats in Blender."
        >
            <header className="hero hero--primary">
                <div className="container">
                    <h1 className="hero__title" style={{ marginBottom: "0px" }}>
                        Glacier 2 Blender Add-on
                    </h1>
                    <p
                        className="hero__subtitle"
                        style={{ fontSize: "18px", marginTop: "0px" }}
                    >
                        Authors: Notex, 2kpr, dafitius, AtomicForce, and piepieonline
                    </p>
                    <p className="hero__subtitle">
                        The Glacier 2 Blender Add-on allows importing and
                        exporting various Glacier 2 file formats in Blender.
                    </p>
                    <a
                        href="https://github.com/glacier-modding/io_scene_glacier/releases/latest/download/io_scene_glacier.zip"
                        className="button button--secondary"
                    >
                        Download latest {addonVersion}
                    </a>
                    <span className="margin-horiz--sm"></span>
                    <a
                        href="/docs/modding/hitman/tools/blender/installation"
                        className="button button--info"
                    >
                        How to install
                    </a>
                    <span className="margin-horiz--sm"></span>
                    <a
                        href="/docs/modding/hitman/tools/blender"
                        className="button button--info"
                    >
                        How to use
                    </a>
                    <div className="margin-vert--sm">
                        <a
                            href="https://github.com/glacier-modding/io_scene_glacier"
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
                    <img src="/img/blender/lod_slider.gif" />
                    <div className="margin-top--lg">
                        <h2>Supported titles</h2>
                        <ul>
                            <li>Hitman 2016</li>
                            <li>Hitman 2</li>
                            <li>Hitman 3</li>
                        </ul>
                        <h2>Requirements</h2>
                        <ul>
                            <li>
                                <a href="https://www.blender.org/" target="_blank">
                                    Blender
                                </a>{" "}
                                <b>3.0.0</b> or above
                            </li>
                        </ul>
                        <div>
                            <h2>Supported formats</h2>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Extension</th>
                                        <th>Description</th>
                                        <th style={{ textAlign: "center" }}>Can import</th>
                                        <th style={{ textAlign: "center" }}>Can export</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {formats.map((format) => (
                                        <tr key={format.extension}>
                                            <td>
                                                <code>{format.extension}</code>
                                            </td>
                                            <td>{format.description}</td>
                                            <td style={{ textAlign: "center" }}>
                                                {format.canImport ? "Yes" : "No"}
                                            </td>
                                            <td style={{ textAlign: "center" }}>
                                                {format.canExport ? "Yes" : "No"}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <p>
                                <i>
                                    Support for more formats or titles may be
                                    added in the future.
                                </i>
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </Layout>
    )
}

import React, { useState, useCallback } from "react"
import Layout from "@theme/Layout"

export default function MaterialOverrides() {
    const [message, setMessage] = useState("");

    const handleDrop = useCallback(async (event) => {
        event.preventDefault();
        const file = event.dataTransfer.files[0];
        if (!file) return;

        if (!file.name.endsWith(".json")) {
            setMessage("Please drop a valid .json file.");
            return;
        }

        let pathWarning = false;

        const text = await file.text();
        try {
            const jsonData = JSON.parse(text);

            if (!jsonData.MATI && jsonData.id) {
                setMessage(`The .material.json you've uploaded appears to be for SMFv3. This tool is only for SMFv2 .material.json files.\nGlacierKit can convert .material.json files to .material.entity.json files natively.\nExtract the MATI as a JSON to your project, right click it in the GlacierKit project view, and click Create Material Entity.`);
                return;
            }

            if (jsonData.MATI.startsWith("[") && jsonData.MATI.endsWith(".pc_mi")) {
                jsonData.MATT = jsonData.MATI.replace(".pc_mi", ".pc_entitytype");
                jsonData.MATB = jsonData.MATI.replace(".pc_mi", ".pc_entityblueprint");
            } else {
                pathWarning = true;
            }

            const modified = appendOverrides(jsonData);
            const materialName = jsonData.Material.Instance[0].Name.replace("mi", "material");
            const blob = new Blob([JSON.stringify(modified, null, 2)], { type: "application/json" });

            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = `${materialName}.json`;
            a.click();

            let message = `Generated ${materialName}.json`;
            if (pathWarning) {
                message += "\nMATT and MATB could not be set due to MATI not being a path. Please set these manually.";
            }
            setMessage(message);
        } catch (err) {
            setMessage("Failed to process file: " + err.message);
            console.error(err);
        }
    }, []);

    const handleDragOver = (event) => {
        event.preventDefault();
    };

    return (
        <Layout
            title="Material overrides (SMFv2)"
            description="Automatically populate overrides section in a (legacy SMFv2) material.json file"
        >
            <main>
                <div className="container margin-vert--lg">
                    <div
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        style={{
                            border: "3px dashed var(--ifm-navbar-link-color)",
                            padding: "8rem",
                            textAlign: "center",
                            borderRadius: "1rem",
                            backgroundColor: "var(--ifm-navbar-background-color)",
                            color: "var(--ifm-navbar-link-color)"
                        }}
                    >
                        <h2>Drop your (legacy SMFv2) material.json file here</h2>
                        <p>and overrides will be automatically added into it.</p>
                        {message && (
                            <div>
                                {message.split("\n").map((line, index) => (
                                    <p key={index}><strong>{line}</strong></p>
                                ))}
                            </div>
                        )}
                    </div>
                    <p style={{ textAlign: "center", marginTop: "2rem" }}>
                        What is this tool used for? Click{" "}
                        <a
                            href="/docs/modding/hitman/guides/suitmodding/usingbodyparts#what-if-my-material-instance-doesnt-have-a-material-entity"
                            style={{ fontWeight: "bold", textDecoration: "none" }}
                        >
                            here
                        </a> for more information.
                    </p>
                    <p style={{ textAlign: "center", marginTop: "2rem" }}>
                        Adapted from code originally created by{" "}
                        <a
                            href="https://github.com/scrungofan"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ fontWeight: "bold", textDecoration: "none" }}
                        >
                            Invalid
                        </a>
                    </p>

                </div>
            </main>
        </Layout>
    );
}

// start of addoverrides.js - created by Invalid
function appendOverrides(json) {
    const material = json.Material.Instance[0].Binder[0];

    const overrides = {
        Overrides: {
            Texture: {},
            Color: {}
        }
    };

    material['Float Value'].forEach(floatVal => {
        if (floatVal.Enabled && !floatVal.Name.includes("gm_mTransform")) {
            overrides.Overrides[floatVal.Name] = floatVal.Value;
        }
    });

    material.Texture.forEach(texture => {
        if (texture.Enabled) {
            overrides.Overrides.Texture[texture.Name.replace("map", "")] = texture['Texture Id'];
        }
    });

    material.Color.forEach(color => {
        if (color.Enabled) {
            overrides.Overrides.Color[color.Name] = color.Value;
        }
    });

    return {
        ...json,
        ...overrides
    };
}
// end of addoverrides.js
import { themes as prismThemes } from 'prism-react-renderer';

/** @type {import('@docusaurus/types').DocusaurusConfig} */
module.exports = {
    title: "glaciermodding.org",
    tagline: "",
    url: "https://glaciermodding.org",
    baseUrl: "/",
    onBrokenLinks: "throw",
    favicon: "img/favicon.ico",
    organizationName: "glacier-modding",
    projectName: "glaciermodding.org",
    markdown: {
        mermaid: true,
        hooks: {
            onBrokenMarkdownLinks: 'warn'
        },
    },
    themeConfig: {
        prism: {
            additionalLanguages: ['json']
        },
        metadata: [
            { name: "keywords", content: "hitman, glacier, modding, 007" },
        ],
        navbar: {
            title: "glaciermodding.org",
            logo: {
                alt: "Glacier Engine 2 Modding Logo",
                src: "img/logo.svg",
            },
            items: [
                {
                    type: "dropdown",
                    label: "Tools",
                    position: "left",
                    items: [
                        {
                            label: "GlacierKit",
                            to: "/glacierkit",
                        },
                        {
                            label: "NavKit",
                            to: "/navkit",
                        },
                        {
                            label: "Hitman Campaign Editor",
                            to: "/hitman-campaign-editor",
                        },
                        {
                            label: "ZHMModSDK",
                            to: "/zhmmodsdk",
                        },
                        {
                            label: "Simple Mod Framework",
                            to: "/simple-mod-framework",
                        },
                        {
                            label: "RPKG Tool",
                            to: "/rpkg",
                        },
                        {
                            label: "G2WwiseDataTool",
                            to: "/g2wwisedatatool",
                        },
                        {
                            label: "G2GFxDataTool",
                            to: "/g2gfxdatatool",
                        },
                        {
                            label: "Rebone",
                            to: "/rebone",
                        },
                        {
                            label: "PrimPort",
                            to: "/primport",
                        },
                        {
                            label: "Blender Add-on",
                            to: "/io_scene_glacier",
                        },
                        {
                            label: "Online XTEA Tool",
                            to: "/tools/online/xtea",
                        },
                        {
                            label: "Material Overrides (SMFv2)",
                            to: "/material-overrides",
                        }
                    ],
                },
                {
                    type: "dropdown",
                    label: "Mods",
                    position: "left",
                    items: [
                        {
                            label: "Featured Mods",
                            to: "/featured-mods",
                        },
                        {
                            label: "Nexus Mods",
                            href: "https://www.nexusmods.com/hitman3",
                        },
                    ],
                },
                {
                    href: "https://hitmandb.glaciermodding.org",
                    label: "HitmanDB",
                },
                {
                    href: "https://bonddb.glaciermodding.org",
                    label: "BondDB",
                },
                {
                    label: "Hitman Resources",
                    href: "https://hitman-resources.netlify.app/",
                },
                {
                    label: "TonyTools",
                    href: "https://tonytools.win/",
                },
                {
                    label: "Documentation",
                    to: "/docs",
                },
                {
                    href: "https://github.com/glacier-modding",
                    position: "right",
                    className: "header-github-link",
                    "aria-label": "GitHub repository",
                },
            ],
        },
        footer: {
            copyright: `<span class="trademark">All third party trademarks (including logos, icons and text) referenced within this website are the property of their respective owners. Unless otherwise stated as such. Glacier Modding's use of third party trademarks does not indicate any relationship, sponsorship, or endorsement between Glacier Modding and the respective trademark owners.</span>`,
            links: [
                {
                    title: "Links",
                    items: [
                        {
                            label: "GitHub",
                            href: "https://github.com/glacier-modding",
                        },
                        {
                            label: "Discord Server",
                            href: "https://discord.gg/6UDtuYhZP6",
                        },
                        {
                            html: "<a href='mailto:contact@glaciermodding.org'>contact@glaciermodding.org</a>"
                        }
                    ],
                },
            ],
        },
        colorMode: {
            defaultMode: "dark",
        },
        announcementBar: {
            id: 'qn3.2',
            content: '<strong>Note!</strong> Simple Mod Framework and GlacierKit have recently updated with entirely new formats. Info and guides may be inaccurate for a time. <a href="/docs/quickentity3.2">Learn more about what this means.</a>',
            backgroundColor: '#aa0009',
            textColor: '#e3e3e3'
        }
    },
    themes: [
        '@docusaurus/theme-mermaid',
        [
            require.resolve("@easyops-cn/docusaurus-search-local"),
            {
                // ... Your options.
                // `hashed` is recommended as long-term-cache of index file is possible.
                hashed: true,
                indexBlog: false,
                docsRouteBasePath: "/",
                // For Docs using Chinese, The `language` is recommended to set to:
                // ```
                // language: ["en", "zh"],
                // ```
            },
        ],
    ],
    presets: [
        [
            "@docusaurus/preset-classic",
            {
                docs: {
                    path: "docs",
                    // routeBasePath: "/",
                    sidebarPath: require.resolve("./sidebars.js"),
                    // Please change this to your repo.
                    editUrl:
                        "https://github.com/glacier-modding/glaciermodding.org/blob/main/",
                },
                theme: {
                    customCss: require.resolve("./src/css/custom.css"),
                },
            },
        ],
    ],
    plugins: [
        [
            "@docusaurus/plugin-client-redirects",
            {
                redirects: [
                    {
                        to: "/tools/online/xtea",
                        from: "/xtea",
                    },
                ],
            },
        ],
    ],
}

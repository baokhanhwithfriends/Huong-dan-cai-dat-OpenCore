const {
    description
} = require('../package')

module.exports = {
    title: 'Hướng dẫn cài đặt OpenCore',
    head: [
        ['meta', {
            name: 'theme-color',
            content: '#3eaf7c'
        }],
        ['meta', {
            name: 'apple-mobile-web-app-capable',
            content: 'yes'
        }],
        ['meta', {
            name: 'apple-mobile-web-app-status-bar-style',
            content: 'black'
        }],
        ["link", {
            rel: "'stylesheet",
            href: "/styles/website.css"
        },]
    ],
    base: '/Huong-dan-cai-dat-OpenCore/',

    watch: {
        $page(newPage, oldPage) {
            if (newPage.key !== oldPage.key) {
                requestAnimationFrame(() => {
                    if (this.$route.hash) {
                        const element = document.getElementById(this.$route.hash.slice(1));

                        if (element && element.scrollIntoView) {
                            element.scrollIntoView();
                        }
                    }
                });
            }
        }
    },

    markdown: {
        extendMarkdown: md => {
            md.use(require('markdown-it-multimd-table'), {
                rowspan: true,
            });
        }
    },

    theme: 'vuepress-theme-succinct',
    globalUIComponents: [
        'ThemeManager'
    ],

    themeConfig: {
        lastUpdated: false,
        repo: 'https://github.com/dortania/OpenCore-Install-Guide',
        editLinks: true,
        editLinkText: 'Cùng giúp chúng mình cải thiện trang này!',
        logo: '/homepage.png',
        nav: [{
            text: 'Sách hướng dẫn từ Dortania',
            items: [{
                text: 'Trang chủ Dortania',
                link: 'https://dortania.github.io/'
            },
            {
                text: 'Khởi đầu với ACPI',
                link: 'https://baokhanhwithfriends.github.io/Khoi-dau-voi-ACPI/'
            },
            {
                text: 'Sau khi cài đặt OpenCore',
                link: 'https://baokhanhwithfriends.github.io/Sau-khi-cai-dat-OpenCore/'
            },
            {
                text: 'Đa khởi động OpenCore',
                link: 'https://baokhanhwithfriends.github.io/Da-khoi-dong-OpenCore/'
            },
            {
                text: 'Hướng dẫn chọn mua card màn hình',
                link: 'https://baokhanhwithfriends.github.io/Huong-dan-chon-mua-card-man-hinh/'
            },
            {
                text: 'Hướng dẫn chọn mua card mạng không dây',
                link: 'https://baokhanhwithfriends.github.io/Huong-dan-chon-mua-card-mang-khong-day/'
            },
            {
                text: 'Hướng dẫn tránh mua lầm phần cứng "khắc tinh"',
                link: 'https://baokhanhwithfriends.github.io/Huong-dan-tranh-mua-lam-phan-cung-khac-tinh-voi-Hackintosh/'
            },
            ]
        },
        ],
        sidebar: [{
            title: 'Phần giới thiệu',
            collapsable: false,
            sidebarDepth: 1,
            children: [
                'prerequisites',
                'macos-limits',
                'find-hardware',
                'terminology',
                'why-oc',
            ]
        },
        {
            title: 'Tạo USB',
            collapsable: false,
            sidebarDepth: 2,
            children: [{
                title: 'Quy trình tạo USB cài đặt',
                collapsable: true,
                path: '/installer-guide/',
                sidebarDepth: 1,
                children: [
                    '/installer-guide/mac-install',
                    '/installer-guide/windows-install',
                    '/installer-guide/linux-install',
                ],
            },
                '/installer-guide/opencore-efi',
                'ktext',
            ['https://dortania.github.io/Getting-Started-With-ACPI/', 'Khởi đầu với ACPI'],
                '/config.plist/',
            ]
        },
        {
            title: 'Thiết lập config',
            collapsable: false,
            children: [{
                title: 'Cấu hình config.plist trên máy tính bàn Intel',
                collapsable: true,
                sidebarDepth: 1,
                children: [
                    ['/config.plist/penryn', 'Kiến trúc Yonah, Conroe hoặc Penryn'],
                    ['/config.plist/clarkdale', 'Kiến trúc Lynnfield hoặc Clarkdale'],
                    ['/config.plist/sandy-bridge', 'Kiến trúc Sandy Bridge'],
                    ['/config.plist/ivy-bridge', 'Kiến trúc Ivy Bridge'],
                    ['/config.plist/haswell', 'Kiến trúc Haswell hoặc Broadwell'],
                    ['/config.plist/skylake', 'Kiến trúc Skylake'],
                    ['/config.plist/kaby-lake', 'Kiến trúc Kaby Lake'],
                    ['/config.plist/coffee-lake', 'Kiến trúc Coffee Lake'],
                    ['/config.plist/comet-lake', 'Kiến trúc Comet Lake'],
                ]
            },
            {
                title: 'Cấu hình config.plist trên Laptop, NUC Intel',
                collapsable: true,
                sidebarDepth: 1,
                children: [
                    ['/config-laptop.plist/arrandale', 'Kiến trúc Clarksfield và Arrandale'],
                    ['/config-laptop.plist/sandy-bridge', 'Kiến trúc Sandy Bridge'],
                    ['/config-laptop.plist/ivy-bridge', 'Kiến trúc Ivy Bridge'],
                    ['/config-laptop.plist/haswell', 'Kiến trúc Haswell'],
                    ['/config-laptop.plist/broadwell', 'Kiến trúc Broadwell'],
                    ['/config-laptop.plist/skylake', 'Kiến trúc Skylake'],
                    ['/config-laptop.plist/kaby-lake', 'Kiến trúc Kaby Lake hoặc Amber Lake Y'],
                    ['/config-laptop.plist/coffee-lake', 'Kiến trúc Coffee Lake hoặc Whiskey Lake'],
                    ['/config-laptop.plist/coffee-lake-plus', 'Kiến trúc Coffee Lake Plus hoặc Comet Lake'],
                    ['/config-laptop.plist/icelake', 'Kiến trúc Ice Lake'],
                ]
            },
            {
                title: 'Cấu hình config.plist trên máy trạm (HEDT), máy chủ Intel',
                collapsable: true,
                sidebarDepth: 1,
                children: [
                    ['/config-HEDT/nehalem', 'Kiến trúc Nehalem hoặc Westmere'],
                    ['/config-HEDT/ivy-bridge-e', 'Kiến trúc Sandy hoặc Ivy Bridge-E'],
                    ['/config-HEDT/haswell-e', 'Kiến trúc Haswell-E'],
                    ['/config-HEDT/broadwell-e', 'Kiến trúc Broadwell-E'],
                    ['/config-HEDT/skylake-x', 'Kiến trúc Skylake-X hoặc Cascade Lake-X/W'],
                ]
            },
            {
                title: 'Cấu hình config.plist trên máy tính bàn AMD',
                collapsable: true,
                sidebarDepth: 1,
                children: [
                    '/AMD/fx',
                    '/AMD/zen',
                ]
            },
            ['/config.plist/security', 'Tính năng Khởi động An toàn của Apple']
            ]
        },
        {
            title: 'Bắt đầu cài đặt',
            collapsable: false,
            children: [
                '/installation/installation-process',

            ]
        },
        {
            title: 'Khắc phục sự cố',
            collapsable: false,
            children: [
                '/troubleshooting/troubleshooting',
                {
                    title: '',
                    collapsable: false,
                    children: [
                        '/troubleshooting/extended/opencore-issues',
                        '/troubleshooting/extended/kernel-issues',
                        '/troubleshooting/extended/userspace-issues',
                        '/troubleshooting/extended/post-issues',
                        '/troubleshooting/extended/misc-issues',

                    ]
                },
                '/troubleshooting/debug',
                '/troubleshooting/boot',
                '/troubleshooting/kernel-debugging',
            ]
        },
        {
            title: 'Sau cài đặt',
            collapsable: false,
            children: [
                ['https://dortania.github.io/OpenCore-Post-Install/', 'Post-Install'],
                {
                    title: 'Khắc phục sự cố chung (Universal)',
                    collapsable: true,
                    sidebarDepth: 1,
                    children: [
                        ['https://dortania.github.io/OpenCore-Post-Install/universal/security', 'Security and FileVault'],
                        ['https://dortania.github.io/OpenCore-Post-Install/universal/audio', 'Fixing Audio'],
                        ['https://dortania.github.io/OpenCore-Post-Install/universal/oc2hdd', 'Booting without USB'],
                        ['https://dortania.github.io/OpenCore-Post-Install/universal/update', 'Updating OpenCore, kexts and macOS'],
                        ['https://dortania.github.io/OpenCore-Post-Install/universal/drm', 'Fixing DRM'],
                        ['https://dortania.github.io/OpenCore-Post-Install/universal/iservices', 'Fixing iServices'],
                        ['https://dortania.github.io/OpenCore-Post-Install/universal/pm', 'Fixing Power Management'],
                        ['https://dortania.github.io/OpenCore-Post-Install/universal/sleep', 'Fixing Sleep'],
                        ['https://dortania.github.io/OpenCore-Post-Install/usb/', 'Fixing USB'],
                    ]
                },
                {
                    title: 'Khắc phục sự cố dành riêng cho Laptop',
                    collapsable: true,
                    children: [
                        ['https://dortania.github.io/OpenCore-Post-Install/laptop-specific/battery', 'Fixing Battery Read-outs'],

                    ]
                },
                {
                    title: 'Làm đẹp/Giao diện',
                    collapsable: true,
                    children: [
                        ['https://dortania.github.io/OpenCore-Post-Install/cosmetic/verbose', 'Fixing Resolution and Verbose'],
                        ['https://dortania.github.io/OpenCore-Post-Install/cosmetic/gui', 'Add GUI and Boot-chime'],
                    ]
                },
                {
                    title: 'Chạy nhiều hệ điều hành',
                    collapsable: true,
                    children: [
                        ['https://dortania.github.io/OpenCore-Multiboot/', 'OpenCore Multiboot'],
                        ['https://dortania.github.io/OpenCore-Post-Install/multiboot/bootstrap', 'Setting up LauncherOption'],
                        ['https://dortania.github.io/OpenCore-Post-Install/multiboot/bootcamp', 'Installing BootCamp'],
                    ]
                },
                {
                    title: 'Linh tinh lang tang',
                    collapsable: true,
                    children: [
                        ['https://dortania.github.io/OpenCore-Post-Install/misc/rtc', 'Fixing RTC'],
                        ['https://dortania.github.io/OpenCore-Post-Install/misc/msr-lock', 'Fixing CFG Lock'],
                        ['https://dortania.github.io/OpenCore-Post-Install/misc/nvram', 'Emulated NVRAM'],
                    ]
                },
            ]
        },
        {
            title: 'Phần phụ trợ',
            collapsable: false,
            sidebarDepth: 2,
            children: [
                '/extras/kaslr-fix',
                '/extras/spoof',
                ['https://github.com/dortania/OpenCore-Install-Guide/tree/master/clover-conversion', 'Chuyển đổi từ Clover'],
                '/extras/smbios-support.md',
                
            ]
        },
        {
            title: 'Cụ thể về hệ điều hành mới',
            collapsable: false,
            children: [
                '/extras/tahoe',
            ]
        },
        {
            title: 'Lặt vặt',
            collapsable: false,
            children: [
                'CONTRIBUTING',
                '/misc/credit',
            ]
        },
        ],
    },
    plugins: [
        '@vuepress/back-to-top',
        'vuepress-plugin-smooth-scroll',
        'vuepress-plugin-fulltext-search',
        ['@vuepress/medium-zoom',
            {
                selector: ".theme-succinct-content :not(a) > img",
                options: {
                    background: 'var(--bodyBgColor)'
                }
            }],
    ]
}
<?php

return [
    'paths' => [
        'themes_root' => env('LTT_THEMES_ROOT', resource_path('themes')),
        'public_root' => env('LTT_PUBLIC_ROOT', public_path('build/themes')),
    ],

    'build' => [
        'content'    => [
            resource_path('views/**/*.php'),
            resource_path('js/**/*.{js,ts,jsx,tsx,vue}'),
            base_path('app/View/**/*.php'),
            base_path('app/Livewire/**/*.php'),
            base_path('storage/framework/views/*.php'),
            // add any node_modules/vendor globs you truly need
        ],
        'dark_mode'  => env('LTT_DARK_MODE', 'class'), // or 'media'
        'out_dir'    => env('LTT_OUT_DIR', public_path('build/themes')),
        'manifest'   => env('LTT_MANIFEST', public_path('build/themes/manifest.json')),

        // Optional: force building extra themes (e.g., preview themes not mapped to contexts)
        'also_build' => array_filter(explode(',', env('LTT_ALSO_BUILD', ''))), // "ocean,forest"
    ],

    // Global default build mode; per-theme can override below
    'mode' => env('LTT_MODE', 'preset'), // 'preset' | 'variables'

    // Per-theme overrides (tiny; only things that change build behavior)
    'themes' => [
        // 'ocean' => ['mode' => 'variables'],
        // 'admin' => ['mode' => 'preset'],
    ],

    // Build-time themes available to the app
    'active' => [
            'default',
            'admin',
        ],

    // Context resolution → which theme to serve
    'contexts' => [
        // base mapping
        'public' => 'default',
        'admin'  => 'admin',

        'guards' => [
            // 'web'   => 'default',
            // 'admin' => 'admin',
        ],
        'subdomains' => [
            // 'admin' => 'admin',
        ],
        'paths' => [
            // '/admin*' => 'admin',
        ],

    ],

    // Runtime resolution rules
    'runtime' => [
        'strategy' => [
            'route_context', 'guard', 'subdomain', 'path', 'session', 'query'
        ],
        'guards' => [
            // 'admin' => 'admin',
        ],
        'subdomains' => [
            // 'admin' => 'admin',
        ],
        'paths' => [
            // '/admin*' => 'admin',
        ],

        // 'allow_query_override' => (bool) env(
        //     'LTT_ALLOW_QUERY_OVERRIDE',
        //     env('APP_ENV', 'production') !== 'production'
        // ),

        'allow_query_override' => true,

        'default_context' => 'public',
    ],


];

const path = require('path')

const svgSpriteDirs = [
    path.resolve(__dirname, 'src/svg/'),
    require.resolve('antd').replace(/index\.js$/, '')
]

export default {
    entry: 'src/index.js',
    svgSpriteLoaderDirs: svgSpriteDirs,
    "theme": "./theme.config.js",
    //接口代理示例
    "proxy": {
        // "/api/v1/doc": {
        //     "target": "http://work.qishilidian.com/",//测试环境
        //     "changeOrigin": true,
        //     "pathRewrite": { "/api/v1/doc": "/doc" }
        // },
        "/api/v1": {
            //"target":"http://192.168.0.135:8080",//超辉哥
            //  "target":"http://192.168.0.141:8090",//泽哥
            // "target":"http://192.168.1.115:8090",//双哥
            // "target":"http://192.168.1.56:8090",//刚哥
            "target": "http://test.qishilidian.com/",//测试环境
            // "target": "http://uatend.qishilidian.com/",//预发布环境
            // "target": "http://backend.qishiyidian.com/",//生产环境
            "changeOrigin": true,
            "pathRewrite": { "/api/v1": "" }
        }
    },
    externals: [
        { 'react': 'React' },
        { 'react-dom': 'ReactDOM' },
        { 'echarts': 'echarts' },
        { 'antd': 'antd' }
    ],
    "env": {
        "development": {
            "extraBabelPlugins": [
                "dva-hmr",
                "transform-runtime",
                "transform-decorators-legacy",
                ["module-resolver", {
                    "alias": {
                        "@": `${__dirname}/src`,
                        "@c": `${__dirname}/src/components`,
                        "@s": `${__dirname}/src/services`
                    }
                }]
            ]
        },
        "production": {
            "extraBabelPlugins": [
                "transform-runtime",
                "transform-decorators-legacy",
                "transform-remove-console",
                ["module-resolver", {
                    "alias": {
                        "@": `${__dirname}/src`,
                        "@c": `${__dirname}/src/components`,
                        "@s": `${__dirname}/src/services`
                    }
                }]
            ]
        }
    }
}

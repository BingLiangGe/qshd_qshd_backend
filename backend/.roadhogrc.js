const path = require('path')

const svgSpriteDirs = [
	path.resolve(__dirname, 'src/svg/'),
	require.resolve('antd').replace(/index\.js$/, ''),
]

export default {
	entry: 'src/index.js',
	svgSpriteLoaderDirs: svgSpriteDirs,
	"theme": "./theme.config.js",
	//接口代理示例
	"proxy": {
		"/api/v1": {
			"target": "http://120.26.236.231:8080/",
			// "target": "http://111.230.170.27:8182",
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
						"@s": `${__dirname}/src/services`,
					}
				}]
			]
		},
		"production": {
			"extraBabelPlugins": [
				"transform-runtime",
				"transform-decorators-legacy",
				["module-resolver", {
					"alias": {
						"@": `${__dirname}/src`,
						"@c": `${__dirname}/src/components`,
						"@s": `${__dirname}/src/services`,
					}
				}]
			]
		}
	}
}

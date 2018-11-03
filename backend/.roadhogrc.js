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
      "target":"http://47.106.39.183:8081",
      // "target":"http://192.168.1.153:8080",//刚哥
      // "target":"http://192.168.1.135:8090",//刚哥
      //"target": "http://test.qishilidian.com/",//测试环境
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

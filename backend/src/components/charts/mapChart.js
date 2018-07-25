import React, { Component, PropTypes } from 'react';
import echarts from 'echarts';
import request from '../../utils/request';
import { Button } from 'antd/lib/radio';

const mapJson = require('./china.json');

echarts.registerMap('china', mapJson);

const sty = {
	but: {
		position: 'absolute',
		right: 0,
		borderRadius: '4px',
		zIndex: 1
	}
};

/**
 * 由于地图插件暂时不支持自定义，
 * 所以只需传data进来即可
 */
class MapChart extends Component {
	constructor(props, context) {
		super(props, context);
		this.chartResize = this.chartResize.bind(this);
		this.chartResizeTimeout = this.chartResizeTimeout.bind(this);
		this.onHandleGeoselectchanged = this.onHandleGeoselectchanged.bind(this);
		this.state = {
			loading: false,
			name: null
		};
	}

	componentDidMount() {
		this.myChart = echarts.init(this.chartDom, 'shine');
		const option = this.getOption();
		const seriesData = this.getMapData(this.props.data);
		option.series[0].data = seriesData;
		this.myChart.setOption(option);
		if (this.props.select) {
			this.myChart.on('mapselectchanged', this.onHandleGeoselectchanged);
		}

		window.addEventListener('resize', this.chartResize);
		document.addEventListener('mouseup', this.chartResizeTimeout);

		setTimeout(() => {
			this.chartResize();
		}, 100);
		this.myChart.on('click', async ({ name }) => {
			if (this.state.name) return;
			let json = echarts.getMap(name);
			if (!json) {
				this.setState({ loading: true });
				json = await window.fetch(`./map/${name}.json`).then(r => r.json());
				echarts.registerMap(name, json);
			} else {
				json = json.geoJson;
			}
			this.setState({ loading: false, name });
			const newOp = this.getOption();
			newOp.series[0].mapType = name;
			newOp.series[0].data = this.getMapData(this.props.data, json);
			this.myChart.setOption(newOp);
		});
	}

	componentWillReceiveProps(nextProps) {
		const option = this.getOption();
		const seriesData = this.getMapData(nextProps.data);

		if (nextProps.formatter) {
			option.tooltip.formatter = nextProps.formatter;
		}
		option.series[0].data = seriesData;
		option.visualMap.min = nextProps.min;
		option.visualMap.max = nextProps.max;
		this.myChart.setOption(option);
	}

	componentWillUnmount() {
		window.removeEventListener('resize', this.chartResize);
		document.removeEventListener('mouseup', this.chartResizeTimeout);
	}

	onHandleGeoselectchanged(item) {
		this.props.onSelect(item);
	}

	// 计算map 需要的格式的数据
	getMapData(data, map = mapJson) {
		data = data.filter(d => d.name);
		const seriesData = map.features.map(f => ({ name: f.properties.name, value: 0 }));
		return seriesData.concat(data.map(d => ({ name: d.name.replace(/[省市]/, ''), value: d.value })));
	}

	getOption() {
		const { chart: { map: { colors } } } = this.context.theme;
		return {
			title: {
				text: '',
				subtext: '',
				left: 'center',
			},
			tooltip: {
				trigger: 'item',
				formatter: '{b}:{c}',
			},
			visualMap: {
				min: this.props.min,
				max: this.props.max,
				left: '20px',
				top: 'bottom',
				text: [
					'高', '低',
				],
				calculable: true,
				show: true,
				color: colors || ['#ffec94', '#4cd8da', '#00badb'],
			},
			series: [
				{
					name: '',
					type: 'map',
					mapType: 'china',
					selectedMode: this.props.select ? 'single' : false,
					roam: false,
					label: {
						normal: {
							show: true,
						},
						emphasis: {
							show: false,
						},
					},
					data: [],
				},
			],
		};
	}

	chartResize() {
		this.myChart.resize();
	}

	chartResizeTimeout() {
		setTimeout(() => {
			this.myChart.resize();
		});
	}

	back = () => {
		this.setState({ name: null });
		const newOp = this.getOption();
		newOp.series[0].mapType = 'china';
		newOp.series[0].data = this.getMapData(this.props.data);
		this.myChart.setOption(newOp);
	}

	render() {
		const { height, width } = this.props;
		const { name } = this.state;
		const style = { height: `${height}px`, width: `${width}px`, position: 'relative' };
		return (
			<div style={style}>
				{name ? <Button style={sty.but} onClick={this.back}>返回</Button> : null}
				<div
					style={style}
					ref={(c) => {
						this.chartDom = c;
					}}
				/>
			</div>
		);
	}
}

MapChart.defaultProps = {
	onSelect: () => { },
	min: 0,
	max: 100
};

MapChart.propTypes = {
	onSelect: PropTypes.func,
	data: PropTypes.array
};

MapChart.contextTypes = {
	theme: PropTypes.object
};

export default MapChart;

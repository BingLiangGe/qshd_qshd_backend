/**
 * 地图选点获取经纬度
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Popover, Button, Input, message } from 'antd';
import _ from 'lodash';
import { randomStr } from '../../utils/util';
import mapOnLoad, { isMapOnLoad } from '../../utils/map';

require('./detailGrid.less');

let geocoder = null;

const styles = {
	if: {
		border: 'none',
		height: '500px',
		width: '800px'
	},
	main: {
		height: '500px'
	},
	opt: {
		padding: '5px 10px',
		textAlign: 'right'
	},
	inputView: {
		position: 'absolute',
		top: '8px',
		width: '100%',
		padding: '5px'
	},
	search: {
		position: 'absolute',
		top: '5px',
		right: '5px'
	},
	span: {
		marginRight: '1em'
	}
};


class MapLocation extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			inputValue: '',
			value: [],
			visible: false,
			oldValue: []//旧的经纬度
		};
		this.key = randomStr();
		geocoder ? null : mapOnLoad(() => window.AMap.service('AMap.Geocoder', () => geocoder = new window.AMap.Geocoder({})));
	}

	componentWillReceiveProps(nextProps) {
		if (this.state.visible && !nextProps.visible) this.setState({ visible: false });
	}

	componentDidUpdate(prevProps, prevState) {
		const { value } = this.state;
		if (!_.isEqual(prevState.value, value)) {
			this.addMarker({ lnglat: value });
		}
	}

	onChange = () => {
		const { oldValue, value } = this.state
		const newValue = oldValue.length ? oldValue : value
		this.setState({ visible: false, value: newValue});
		const { onChange } = this.props;
		onChange ? onChange(newValue) : null;
	}

	onMapClick = e => {
		let value = e.lnglat ? [e.lnglat.lng.toString(), e.lnglat.lat.toString()] : [e.lng.toString(), e.lat.toString()]
		this.setState({ oldValue: value });
		this.addMarker({ lnglat: value });
	}

	setData(data) {
		const newState = { ...data };
		this.setState(newState);
	}

	getValue() {
		return this.state.value.concat();
	}

	init = () => {
		let _this = this
		this.setState({ visible: true });
		if (this.inited) return;
		setTimeout(() => {
			const { value } = this.state;
			this.map = new window.AMap.Map(this.key, {
				resizeEnable: true,
				zoom: 20,
				center: value && value.length ? value : [116.480983, 40.0958]
			});
			this.marker = new window.AMap.Marker({
				position: value,
				map: this.map
			});
			AMap.plugin('AMap.Autocomplete', function () {//回调函数
				var autoOptions = {
					city: "", //城市，默认全国
					input: "tipinput",//使用联想输入的input的id
					citylimit: true,//是否强制在默认设置城市里搜索
				};
				var autocomplete = new AMap.Autocomplete(autoOptions);

				AMap.event.addListener(autocomplete, "select", data => {
					_this.handleClickChange(true)
					data.poi.location ? _this.onMapClick(data.poi.location) : message.warning("暂未搜索到地址, 请重新搜索!")
					_this.map.setCenter([data.poi.location.lng, data.poi.location.lat])
					_this.map.setZoom(20)
				});
			});
			this.map.on('click', this.onMapClick);
			this.inited = true;
		}, 300);
	}

	addMarker = e => {
		if (!this.inited) return;
		if (this.marker) this.map.clearMap()
		this.marker = new window.AMap.Marker({
			position: e.lnglat,
			map: this.map,
		});

	}

	// search = _.debounce(() => {
	// 	const { inputValue } = this.state;
	// 	geocoder.getLocation(inputValue, (status, result) => {
	// 		if (status === 'complete' && result.info === 'OK' && result.geocodes.length) {
	// 			this.setState({ value: result.geocodes[0].location.toString().split(',') });
	// 			this.map.setCenter(result.geocodes[0].location);
	// 		} else {
	// 			message.error('搜索失败，请重新选择');
	// 		}
	// 	});
	// }, 300)

	handleClickChange = (visible) => {
		const { value } = this.state
		if(!visible) {
			this.map.clearMap()
			this.marker = new window.AMap.Marker({
				position: value,
				map: this.map,
			});
			this.map.setCenter(value)
		}
		this.setState({
			visible
		});
	}

	render() {
		const { params, visible: v, ...props } = this.props;
		const { inputValue, value, visible } = this.state;
		return (
			<Popover
				visible={visible}
				onVisibleChange={this.handleClickChange}
				trigger="click"
				placement="bottomLeft"
				overlayClassName="ant-popover-inner-content-no-border"
				{...props}
				content={
					<div>
						<div id={this.key} style={styles.if}></div>
						<div style={styles.opt}>
							<Button type="primary" onClick={this.onChange}>确定</Button>
						</div>
						<div style={styles.inputView}>
							<Input style={styles.input} id="tipinput" vlaue={inputValue} placeholder="搜索位置,关键字" onChange={e => this.setState({ inputValue: e.target.value })} />
							{/* <Button type="primary" onClick={this.search} style={styles.search} icon="search" className="search">搜索</Button> */}
						</div>
					</div>
				}
			>
				<span style={styles.span}>{value.join(' , ')}</span>
				<Button onClick={this.init}>选择经纬度</Button>
			</Popover>
		);
	}
}


MapLocation.propTypes = {

};

export default MapLocation;

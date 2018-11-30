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
			visible: false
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
		this.setState({ visible: false });
		const { onChange } = this.props;
		onChange ? onChange(this.value) : null;
	}

	onMapClick = e => {
		this.setState({ value: e.lnglat.toString().split(',') });
	}

	setData(data) {
		const newState = { ...data };
		this.setState(newState);
	}

	getValue() {
		return this.state.value.concat();
	}

	init = () => {
		this.setState({ visible: true });
		if (this.inited) return;
		setTimeout(() => {
			const { value } = this.state;
			this.map = new window.AMap.Map(this.key, {
				resizeEnable: true,
				zoom: 18,
				center: value && value.length ? value : [116.480983, 40.0958]
			});
			this.marker = new window.AMap.Marker({
				position: value.lnglat,
				map: this.map
			});
			this.map.on('click', this.onMapClick);
			this.inited = true;
		}, 300);
	}

	addMarker = e => {
		if (!this.inited) return;
		if (this.marker) this.map.remove(this.marker);
		this.marker = new window.AMap.Marker({
			position: e.lnglat,
			map: this.map
		});
	}

	search = _.debounce(() => {
		const { inputValue } = this.state;
		geocoder.getLocation(inputValue, (status, result) => {
			if (status === 'complete' && result.info === 'OK' && result.geocodes.length) {
				this.setState({ value: result.geocodes[0].location.toString().split(',') });
				this.map.setCenter(result.geocodes[0].location);
			} else {
				message.error('搜索失败，请在地图上选择');
			}
		});
	}, 300)

	render() {
		const { params, visible: v, ...props } = this.props;
		const { inputValue, value, visible } = this.state;
		return (
			<Popover
				visible={visible}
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
							<Input style={styles.input} vlaue={inputValue} onChange={e => this.setState({ inputValue: e.target.value })} />
							<Button type="primary" onClick={this.search} style={styles.search} icon="search" className="search">搜索</Button>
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

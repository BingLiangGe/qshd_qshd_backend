/**
 * 设备地图展示
 */
import React, { Component } from 'react';
import { Row, Col } from 'antd';
import { isSuccess } from '../../../configs/error';
import { getDeviceMapList } from '../../../services/device';
import DigitalBoard from '../../../components/digitalBoard';
import boardTypes from '../../../components/digitalBoard/types';
import Filter from './filter';
import Map from './map';
import { getDeviceBoard } from '../../../services/analysis';

const types = boardTypes.filter(d => d.type === 'device');

class DeviceMap extends Component {
	state = {
		queryData: {

		},
		display: [],
		list: [],
		sidebarProps: {}
	}

	componentWillMount() {
		this.query();
		this.getDisplay();
	}

	getDisplay = async () => {
		const res = await getDeviceBoard();
		if (isSuccess(res)) {
			this.setState({
				display: res.display || [],
			});
		}
	}

	query = async () => {
		const { queryData } = this.state;
		const res = await getDeviceMapList(queryData);
		if (isSuccess(res)) {
			this.setState({ list: res.data });
		}
	}

	queryChange = queryData => {
		this.setState({
			queryData
		}, this.query);
	}

	render() {
		const { list, queryData, sidebarProps, display = [] } = this.state;
		const showTypes = types.filter(t => display.includes(typeof t.dataKey === 'function' ? t.datakey : t.dataKey));
		return (
			<div className="content-inner">
				<Row gutter={16} >
					{
						showTypes.map(t => (
							<Col className="gutter-row" xs={24} sm={12} md={12} lg={6}>
								<DigitalBoard {...t} />
							</Col>
						))
					}
				</Row>
				<Filter search={this.queryChange} reset={() => this.setState({ sidebarProps: {} })} />
				<Map list={list} queryData={queryData} sidebarProps={sidebarProps} clickMarker={props => this.setState({ sidebarProps: props })} />
			</div>
		);
	}
}

export default DeviceMap;

/**
 * 用户分析模块，因为首页要自定义看板，基本所有模块各自解耦
 */
import React, { Component } from 'react';
import { Tabs, Row, Col } from 'antd';
import { connect } from 'dva';
import DigitalBoard from '../../components/digitalBoard';
import boardTypes from '../../components/digitalBoard/types';
import NewTrendLine from './charts/newTrendLine';
import ActiveTrendLine from './charts/activeTrendLine';
import { api, getDeviceBoard } from '../../services/analysis';
import { isSuccess } from '../../services/maintainer';

const TabPane = Tabs.TabPane;

const styles = {
	selectView: {
		marginBottom: '20px'
	},
	view: {
		marginTop: '20px'
	},
	select: {
		width: '200px'
	},
	row: {
		padding: '1em'
	}
};

const types = boardTypes.filter(d => d.type === 'fault');

@connect(({ app }) => ({ productId: app.productId }))
class AlarmAnalysis extends Component {

	render() {
		const { productId } = this.props;
		return (
			<div className="content-inner">
				<Row gutter={16} >
					{
						types.map(t => (
							<Col className="gutter-row" xs={24} sm={12} md={12} lg={6}>
								<DigitalBoard {...t} />
							</Col>
						))
					}
				</Row>
				<div style={styles.view}>
					<Tabs>
						<TabPane tab="故障设备数趋势" key="1">
							<NewTrendLine
								productId={productId}
								dataKey="故障设备数"
							/>
						</TabPane>
						<TabPane tab="报警设备数趋势" key="2">
							<ActiveTrendLine
								productId={productId}
								dataKey="报警设备数"
							/>
						</TabPane>
					</Tabs>
				</div>
			</div>
		);
	}
}

export default AlarmAnalysis;

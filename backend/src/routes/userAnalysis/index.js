/**
 * 用户分析模块，因为首页要自定义看板，基本所有模块各自解耦
 */
import React, { Component } from 'react';
import { Select, Tabs, Row, Col } from 'antd';
import DigitalBoard from '../../components/digitalBoard';
import boardTypes from '../../components/digitalBoard/types';
import NewTrendLine from './charts/newTrendLine';
import ActiveTrendLine from './charts/activeTrendLine';
import TotalTrendLine from './charts/totalTrendLine';
import MyMapChart from './charts/mapChart';
import UserRank from './charts/userRank';
import UserSexAnalysis from './charts/userSexAnalysis';
import UserTimesAnalysis from './charts/userTimesAnalysis';
import { isSuccess } from '../../configs/error';
import { getUserBoard } from '../../services/analysis';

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

const types = boardTypes.filter(d => d.type === 'user');

class UserAnalysis extends Component {

	state = {
		display: [],
	}

	componentDidMount() {
		this.getDisplay();
	}

	getDisplay = async () => {
		const res = await getUserBoard();
		if (isSuccess(res)) {
			this.setState({
				display: res.display || [],
			});
		}
	}

	render() {
		const { display = [] } = this.state;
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
				<div style={styles.view}>
					<Tabs>
						<TabPane tab="新增用户趋势" key="1">
							<NewTrendLine />
						</TabPane>
						<TabPane tab="活跃用户趋势" key="2">
							<ActiveTrendLine />
						</TabPane>
						<TabPane tab="用户总数趋势" key="3">
							<TotalTrendLine />
						</TabPane>
					</Tabs>
				</div>
				<Row gutter={16} style={styles.row} >
					<Col className="gutter-row" xs={24} sm={12}>
						<MyMapChart />
					</Col>
					<Col className="gutter-row" xs={24} sm={12}>
						<UserRank />
					</Col>
				</Row>
				<Row gutter={16} style={styles.row} >
					<Col className="gutter-row" xs={24} sm={12}>
						<UserSexAnalysis />
					</Col>
					<Col className="gutter-row" xs={24} sm={12}>
						<UserTimesAnalysis />
					</Col>
				</Row>
			</div>
		);
	}
}

export default UserAnalysis;

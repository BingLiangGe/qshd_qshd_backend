/**
 * 用户分析模块，因为首页要自定义看板，基本所有模块各自解耦
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Select, Tabs, Row, Col } from 'antd';
import { connect } from 'dva';
import DigitalBoard from '../../components/digitalBoard';
import boardTypes from '../../components/digitalBoard/types';
import NewTrendLine from './charts/newTrendLine';
import ActiveTrendLine from './charts/activeTrendLine';
import UsePercentTrendLine from './charts/usePercentTrendLine';
import MyMapChart from './charts/mapChart';
import DeviceRank from './charts/deviceRank';
import showInHeader from '../../components/decorator/showInHeader';
import { isSuccess } from '../../services/maintainer';
import { api, getDeviceBoard, getDeviceDitribution, getDeviceRank } from '../../services/analysis';
import Pc, { isReleaseVersion } from '../../components/permissionControl';

const Option = Select.Option;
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

function show(pro, name) {
	const is = pro === '博力威电池';
	if (is) return name !== '租赁设备台数';
	else return true;
}

const types = boardTypes.filter(d => d.type === 'device');

@showInHeader(['productSelect'])
class DeviceAnalysis extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: {
				productId: props.productId
			},
			display: [],
		};
	}

	componentDidMount() {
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

	render() {
		const { display = [] } = this.state;
		const showTypes = types.filter(t => display.includes(typeof t.dataKey === 'function' ? t.datakey : t.dataKey));
		const { productId, productName, user: { permissions = [] } } = this.props;
		const activeVersion = isReleaseVersion(permissions, api.deviceActiveTrendAnalysis);
		const userVersion = isReleaseVersion(permissions, api.usePercentTrendAnalysis);
		return (
			<div className="content-inner">
				<Row gutter={16} >
					{
						showTypes.map(t => {
							if (show(productName, t.name)) {
								return (
									<Col className="gutter-row" xs={24} sm={12} md={12} lg={6}>
										<DigitalBoard {...t} queryData={{ productId }} />
									</Col>
								);
							}
						})
					}
				</Row>
				{
					productName !== '博力威电池' && (
						<Row gutter={16} style={styles.row} >
							<Pc url={api.getDeviceDitribution}>
								<Col className="gutter-row" xs={24} sm={12}>
									<MyMapChart productId={productId} />
								</Col>
							</Pc>
							<Pc url={api.getDeviceRank}>
								<Col className="gutter-row" xs={24} sm={12}>
									<DeviceRank productId={productId} />
								</Col>
							</Pc>
						</Row>
					)
				}
				<div style={styles.view}>
					<Tabs>
						<TabPane tab="新增上线趋势" key="1">
							<NewTrendLine productId={productId} />
						</TabPane>
						{
							activeVersion &&
							<TabPane tab="设备活跃趋势" key="2">
								<ActiveTrendLine productId={productId} />
							</TabPane>
						}
						{
							userVersion && productName !== '博力威电池' &&
							<TabPane tab="设备订单率趋势" key="3">
								<UsePercentTrendLine productId={productId} />
							</TabPane>
						}
					</Tabs>
				</div>
			</div>
		);
	}
}

DeviceAnalysis.propTypes = {

};

export default connect(({ app }) => ({ productId: app.productId, productName: app.productName, user: app.user }))(DeviceAnalysis);

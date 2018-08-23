import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { Link } from 'dva/router';
import { Row, Col, Button } from 'antd';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import DigitalBoard from '../../components/digitalBoard';
import boardTypes from '../../components/digitalBoard/types';
import { dayToMoment } from '../../components/dateRange';
import showInHeader from '../../components/decorator/showInHeader';
import Modal from './modal';
import items from './items';
import { isReleaseVersion } from '../../components/permissionControl';
import { api } from '../../services/dashboard';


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
	but: {
		marginLeft: '1em'
	}
};

function show(pro, name) {
	const is = pro === '博力威电池';
	if (is) return name !== '设备地区分布' && name !== '设备地区分布排行' && name !== '设备订单率趋势';
	else return true;
}

function showPanel(pro, name) {
	const is = pro === '博力威电池';
	if (name === '故障设备台数') return false;
	else if (is) return name !== '昨日设备订单率';
	else return true;
}

const defaultDate = dayToMoment(7);

@showInHeader(['productSelect'])
@shouldComponentUpdate
class Dashboard extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: {
				productId: props.productId,
				fromDate: defaultDate[0].format('YYYY-MM-DD HH:mm:ss'),
				toDate: defaultDate[1].format('YYYY-MM-DD HH:mm:ss'),
			}
		};
	}

	componentDidMount() {
		// this.test();
	}

	componentWillReceiveProps(nextProps) {
		this.setState({
			queryData: { ...this.state.queryData, productId: nextProps.productId }
		});
	}


	update = items => {
		const { dispatch } = this.props;
		dispatch({
			type: 'dashboard/update',
			payload: { items }
		});
	}

	getIsRelease = () => {
		const { user: { permissions = [] } } = this.props;
		const isRelease = isReleaseVersion(permissions, api.getUserPanel);
		return isRelease;
	}

	showModal = () => {
		const { dashboard, dispatch } = this.props;
		dispatch({
			type: 'dashboard/set',
			payload: {
				visible: !dashboard.visible
			}
		});
	}

	productChange = productId => {
		const { queryData } = this.state;
		this.setState({ queryData: { ...queryData, productId } });
	}

	versionControl = () => {
		const { dashboard: { panels, userPanels } } = this.props;
		const isRelease = this.getIsRelease();
		Object.keys(panels).forEach(title => {
			switch (title) {
				case '数据展示': {
					Object.keys(panels[title]).forEach(item => {
						switch (item) {
							case '设备分析': {
								if (isRelease) {
									panels[title][item] = panels[title][item].filter(i => ![2, 33, 34].includes(i.itemId));
								} else {
									panels[title][item] = panels[title][item].filter(i => ![3, 4, 42].includes(i.itemId));
									// panels[title][item] = panels[title][item].filter(i => ![3, 4, 35, 37, 38, 39, 42].includes(i.itemId));
								}
								break;
							}
							case '用户分析': {
								if (isRelease) {
									panels[title][item] = panels[title][item].filter(i => ![7, 8].includes(i.itemId));
								} else {
									panels[title][item] = panels[title][item].filter(i => ![40, 41].includes(i.itemId));
								}
								break;
							}
							case '订单分析': {
								if (!isRelease) {
									delete panels[title][item];
								}
								break;
							}
							case '分润分析': {
								if (!isRelease) {
									delete panels[title][item];
								}
								break;
							}
							default: break;
						}
					});
					break;
				}
				case '图表展示': {
					Object.keys(panels[title]).forEach(item => {
						switch (item) {
							case '设备分析': {
								if (!isRelease) {
									panels[title][item] = panels[title][item].filter(i => ![16, 17, 19, 20].includes(i.itemId));
								}
								break;
							}
							case '订单分析': {
								if (!isRelease) {
									delete panels[title][item];
								}
								break;
							}
							default: break;
						}
					});
					break;
				}
				default: break;
			}
		});
	}

	render() {
		const { dashboard, productName } = this.props;
		const { queryData } = this.state;
		const { productId } = queryData;
		const { panels, userPanels, visible } = dashboard;

		const types = []; // 数字看板数组
		const charts = []; // 图表数组

		this.versionControl();

		userPanels.forEach(i => {
			const board = boardTypes.find(b => b.itemId === i.itemId);
			if (board) {
				types.push(board);
			} else {
				const chart = items.find(b => b.itemId === i.itemId);
				chart ? charts.push(chart) : null;
			}
		});

		return (
			<div className="content-inner dashboard">
				<div style={styles.selectView}>
					<Button onClick={this.showModal} style={styles.but}>编辑看板</Button>
				</div>
				<Row gutter={16} >
					{
						types.map(t => {
							if (showPanel(productName, t.name)) {
								return (
									<Col className="gutter-row" xs={24} sm={12} md={12} lg={6} key={t.itemId}>
										{
											t.url ?
												<Link to={t.url[productName] || t.url}><DigitalBoard {...t} queryData={{ productId }} /></Link>
												: <DigitalBoard {...t} queryData={{ productId }} />
										}
									</Col>
								);
							}
						})
					}
				</Row>
				<Row gutter={16}>
					{
						charts.map(c => {
							const { component: MyChart, itemId, ...props } = c;
							if (show(productName, c.name)) {
								return (
									<Col className="gutter-row chartCol" xs={24} sm={12} key={c.itemId}>
										<MyChart {...props} productId={productId} queryData={queryData} />
									</Col>
								);
							}
						})
					}
				</Row>
				<Modal
					productName={productName}
					panels={panels}
					userPanels={userPanels}
					visible={visible}
					handleCancel={this.showModal}
					onOk={this.update}
				/>
			</div>
		);
	}
}

Dashboard.propTypes = {
	dashboard: PropTypes.object,
};

export default connect(({ dashboard, app }) => ({ dashboard, productId: app.productId, user: app.user, productName: app.productName }))(Dashboard);

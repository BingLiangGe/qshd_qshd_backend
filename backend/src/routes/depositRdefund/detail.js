/**
 * 押金退款详情页
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { Link } from 'dva/router';
import { Row, Col, Form, Button, Modal, Input, message, Tabs } from 'antd';
import OederTable from '../order/index';
import RechargeTable from '../recharge/index';
import Pc, { isReleaseVersion } from '../../components/permissionControl';
import { api } from '../../services/depositRdefund';
import { getColumns } from '../../components/export';
import { columns } from './table';

const FormItem = Form.Item;
const TabPane = Tabs.TabPane;

const styles = {
	addBtnContainer: {
		display: "inline-block",
		marginLeft: "10px",
		fontSize: "18px",
	},
	changeBtn: {
		padding: "0 10px",
		height: "auto",
		marginLeft: "10px"
	},
	out: {
		marginBottom: '25px',
		paddingTop: '10px',
		border: '1px solid #eee',
		borderRadius: '6px',
	},
	head: {
		width: '100%',
		borderBottom: '1px solid #eee',
		paddingBottom: '10px',
		marginBottom: '25px',
	},
	tie: {
		display: 'inline-block',
		fontSize: '17px',
		paddingLeft: '20px'
	},
	rig: {
		float: 'right',
		marginRight: '20px'
	},
	span: {
		minHeight: '1em',
		display: 'inline-block'
	}
};

const itemCol = {
	labelCol: { span: 24 },
	wrapperCol: { span: 16 }
};

@connect(({ app }) => ({ user: app.user }))
class Detail extends React.Component {

	componentDidMount() {
		const { dispatch } = this.props;
		const { id } = this.props.params;
		dispatch({
			type: 'depositRdefund/detail',
			payload: id
		});
	}

	renderItem = (c) => {
		const { depositRdefund: { detailData }, loading } = this.props;
		return (
			<div>
				{
					c.key === "opt" ? null :
						<Col span={7} offset={1} key={c.key}>

							<FormItem label={
								<div>
									<span>{c.title}</span>
								</div>
							} {...itemCol}>
								<span style={styles.span}>
									{
										c.render ? c.render(detailData[c.dataIndex], detailData) :
											detailData[c.dataIndex]
									}
								</span>
							</FormItem>
						</Col>
				}
			</div>

		);
	}

	render() {
		const newColumns = [...columns, {
			title: '退款理由',
			key: 'reason',
			dataIndex: 'reason',
		}]
		const { detailData } = this.props.depositRdefund;
		const { user: { permissions = [] }, params: { id }, loading } = this.props;
		const isRelease = isReleaseVersion(permissions, api.detail);
		return (
			<div className="content-inner">
				<div style={styles.out}>
					<div style={styles.head}>
						<h3 style={styles.tie}>押金退款详情</h3>
						<div style={styles.rig}>
							<Link to="/depositRdefund"><Button>返回列表</Button></Link>
						</div>
					</div>
					<Row>
						{JSON.stringify(detailData) !== "{}" ? newColumns.map(this.renderItem) : null}
					</Row>
				</div>
			</div>
		);
	}
}

Detail.propTypes = {

};

export default connect(
	({ depositRdefund, loading }) => ({ depositRdefund, loading })
)(Detail);

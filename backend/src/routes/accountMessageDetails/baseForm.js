/**
 * 详情中的基本信息
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'dva/router';
import { Row, Col, Form, Button } from 'antd';
import { isReleaseVersion } from '../../components/permissionControl';
import { api } from '../../services/accountMessageDetails';
import { getColumns } from '../../components/export';
import { columns } from './table';
import { connect } from 'dva';

const FormItem = Form.Item;

const styles = {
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

@connect(({ app, accountMessageDetails }) => ({ user: app.user, display: accountMessageDetails.detailDisplay }))
class BaseForm extends Component {

	renderItem = (c) => {
		const { detailData } = this.props;
		console.dir(detailData)
		return (
			<Col span={7} offset={1} key={c.key}>
				<FormItem label={c.title} {...itemCol}>
					<span style={styles.span}>
						{c.render ? c.render(detailData[c.dataIndex], detailData) :
							c.dataIndex === 'bindMobile' ? (detailData.mobile ? '是' : '否') :
							detailData[c.dataIndex === 'openid' ? 'openId' : c.dataIndex]
						}
					</span>
				</FormItem>
			</Col>
		);
	}

	render() {
		const { display } = this.props;
		//const newColumns = getColumns(columns, display);
    console.dir(this.props.detailData)
    let newColumns = [
      {title:'订单号', key: "chargeOrderNo", dataIndex: "chargeOrderNo"},
      {title:'订单类型', key: "payType", dataIndex: "payType"},
      {title:'订单费用', key: "money", dataIndex: "money"},
      {title:'下单时间', key: "ctime", dataIndex: "ctime"},
      // {title:'结束订单时间', key: "money", dataIndex: "money"},
      {title:'订单对象', key: "nickName", dataIndex: "nickName"},
      {title:'支付金额', key: "fee", dataIndex: "fee"},
      {title:'支付方式', key: "wallet_name", dataIndex: "wallet_name"},
      // {title:'支付时间', key: "money", dataIndex: "money"},
      ]
		return (
			<div style={styles.out}>
				<div style={styles.head}>
					<h3 style={styles.tie}>订单详情</h3>
					<div style={styles.rig}>
						<Link to="/accountMessageDetails"><Button>返回列表</Button></Link>
					</div>
				</div>
				<Row>
					{newColumns.map(this.renderItem)}
				</Row>
			</div>
		);
	}
}

BaseForm.propTypes = {

};

export default BaseForm;

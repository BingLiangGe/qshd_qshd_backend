/**
 * 详情中的基本信息
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'dva/router';
import { Row, Col, Form, Button } from 'antd';
import { getColumns } from '../../../components/export';
//import { columns } from './../table';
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

const columns = [
  {
    title: '企业名称',
    dataIndex: 'companyName',
    key: 'companyName'
  },
  {
    title: '企业地址',
    key: 'address',
    dataIndex: 'address'
  },
  {
    title: '创建时间',
    key: 'ctime',
    dataIndex: 'ctime'
  },
  {
    title: '企业联系人',
    key: 'companyUsername',
    dataIndex: 'companyUsername'
  },
  {
    title: '联系人电话',
    key: 'companyMobile',
    dataIndex: 'companyMobile'
  },
  {
    title: '企业人数',
    key: 'usercount',
    dataIndex: 'usercount'
  },
  {
    title: '账户总额',
    key: 'moneytotal',
    dataIndex: 'moneytotal'
  },
  {
    title: '可用余额',
    key: 'balance',
    dataIndex: 'balance'
  },
  {
    title: '保证金',
    key: 'moneyfrozen',
    dataIndex: 'moneyfrozen'
  },
  {
    title: '企业员工单人押金金额',
    key: 'depositSingle',
    dataIndex: 'depositSingle'
  },
  {
    title: '单次扣除保证金金额',
    key: 'depositLose',
    dataIndex: 'depositLose'
  },
  {
    title: '最低保证金金额',
    key: 'depositMininum',
    dataIndex: 'depositMininum'
  }
]

const itemCol = {
	labelCol: { span: 24 },
	wrapperCol: { span: 16 }
};

@connect(({ app }) => ({ user: app.user }))
class BaseForm extends Component {

	renderItem = (c) => {

		const { detailData } = this.props;

		return (
			<Col span={7} offset={1} key={c.key}>
				<FormItem label={c.title} {...itemCol}>
					<span style={styles.span}>
            {detailData? detailData[c.dataIndex]:null}
						{/*{c.render ? c.render(detailData[c.dataIndex], detailData) :*/}
							{/*c.dataIndex === 'bindMobile' ? (detailData.mobile ? '是' : '否') :*/}
							{/*detailData[c.dataIndex === 'openid' ? 'openId' : c.dataIndex]*/}
						{/*}*/}
					</span>
				</FormItem>
			</Col>
		);
	}

	render() {
		const { display } = this.props;

		const newColumns = getColumns(columns, display);

		return (
			<div style={styles.out}>
				<div style={styles.head}>
					<h3 style={styles.tie}>用户详情</h3>
					<div style={styles.rig}>
						<Link to="/accountDetails"><Button>返回列表</Button></Link>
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

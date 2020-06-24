/**
 * 详情中的基本信息
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Link ,routerRedux } from 'dva/router';
import { Row, Col, Form, Button } from 'antd';
import { isReleaseVersion } from '../../components/permissionControl';
import { api } from '../../services/employeeList';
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

@connect(({ app, employeeList }) => ({ user: app.user, display: employeeList.detailDisplay }))
class BaseForm extends Component {

	renderItem = (c) => {
		const { detailData } = this.props;
		return (
			<Col span={7} offset={1} key={c.key}>
				<FormItem label={c.title} {...itemCol}>
					<span style={styles.span}>
						{c.render ? c.render(detailData[c.dataIndex], detailData) :
							c.dataIndex === 'province' ? (detailData.province ? detailData.province + detailData.city : '否') :
							detailData[c.dataIndex === 'openid' ? 'openId' : c.dataIndex]
						}
					</span>
				</FormItem>
			</Col>
		);
	}

  backlast =()=> {
    window.history.go(-1)
  }

	render() {
		const { display } = this.props;
		// console.dir(this.props.detailData)
		//const newColumns = getColumns(columns, display);
		let newColumns = [
      {title: "员工昵称", dataIndex: "nickName", key: "nickName"},
      {title: "联系电话", dataIndex: "mobile", key: "mobile"},
      {title: "创建时间", dataIndex: "jointime", key: "jointime"},
      {title: "所属企业", dataIndex: "companyName", key: "companyName"},
      {title: "所在地", dataIndex: "province", key: "province"},
      {title: "押金属性", dataIndex: "payType", key: "payType"}
      // {title: "微信OpenID", dataIndex: "companyName", key: "companyName"},
    ]
		return (
			<div style={styles.out}>
				<div style={styles.head}>
					<h3 style={styles.tie}>员工详情</h3>
					<div style={styles.rig}>
            <div onClick={this.backlast}><Button>返回列表</Button></div>
						{/*<Link to="/employeeList"><Button>返回列表</Button></Link>*/}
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

/**
 * 详情中的基本信息
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'dva/router';
import { Row, Col, Form, Button } from 'antd';
import { isReleaseVersion } from '../../components/permissionControl';
import { api } from '../../services/wxList';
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

@connect(({ app, wxList }) => ({ user: app.user, display: wxList.detailDisplay }))
class BaseForm extends Component {

	renderItem = (c) => {
		const { detailData } = this.props;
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
		const newColumns = getColumns(columns, display);
		console.log(display)
		return (
			<div style={styles.out}>
				<div style={styles.head}>
					<h3 style={styles.tie}>用户详情</h3>
					<div style={styles.rig}>
						<Link to="/wxList"><Button>返回列表</Button></Link>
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

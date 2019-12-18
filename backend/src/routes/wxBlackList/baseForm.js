/**
 * 详情中的基本信息
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'dva/router';
import { Row, Col, Form, Button } from 'antd';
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
	}
};

class BaseForm extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {

		};
	}

	render() {
		const { detailData } = this.props;
		return (
			<div style={styles.out}>
				<div style={styles.head}>
					<h3 style={styles.tie}>用户详情</h3>
					<div style={styles.rig}>
						<Link to="/wxBlackList"><Button>返回列表</Button></Link>
					</div>
				</div>
				<Row>
					<Col span={7} offset={1}>
						<FormItem label="用户头像" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span><img style={{ width: '40px' }} src={detailData.avatar} /></span>
						</FormItem>
					</Col>
					<Col span={7}>
						<FormItem label="用户昵称" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span>{detailData.nickname}</span>
						</FormItem>
					</Col>
					<Col span={7} >
						<FormItem label="授权时间" labelCol={{ span: 24 }} wrapperCol={{ span: 8 }}>
							<span>{detailData.authorizationTime}</span>
						</FormItem>
					</Col>
				</Row>
				<Row>
					<Col span={7} offset={1}>
						<FormItem label="所在地" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span>{detailData.province + detailData.city}</span>
						</FormItem>
					</Col>
					<Col span={7}>
						<FormItem label="性别" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span>{detailData.gender === 1 ? '男' : '女'}</span>
						</FormItem>
					</Col>
					<Col span={7} >
						<FormItem label="OpenId" labelCol={{ span: 24 }} wrapperCol={{ span: 8 }} >
							<span>{detailData.openId}</span>
						</FormItem>
					</Col>
				</Row>
				<Row>
					<Col span={7} offset={1}>
						<FormItem label="是否绑定手机" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span>{detailData.mobile ? '是' : '否'}</span>
						</FormItem>
					</Col>
					{detailData.mobile ? (
						<Col span={7}>
							<FormItem label="手机号" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
								<span>{detailData.mobile}</span>
							</FormItem>
						</Col>
					) : null}
					{/* <Col span={7}>
						<FormItem label='是否绑定充值卡' labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} >
							<span>是</span>
						</FormItem>
					</Col>*/}
				</Row>
				<Row>
					<Col span={7} offset={1}>
						<FormItem label={<span style={{ color: 'red' }}>移入黑名单时间 :</span>} labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span style={{ color: 'red' }}>{detailData.moveInBlackTime}</span>
						</FormItem>
					</Col>
					<Col span={7}>
						<FormItem label={<span style={{ color: 'red' }}>拉黑原因 :</span>} labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span style={{ color: 'red' }}>{detailData.reason}</span>
						</FormItem>
					</Col>
					<Col span={7}>
						<FormItem label={<span style={{ color: 'red' }}>是否扣除积分 :</span>} labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span style={{ color: 'red' }}>{detailData.laheiIntegral ? "扣除" : "不扣除"}</span>
						</FormItem>
					</Col>
				</Row>

			</div>
		);
	}
}

BaseForm.propTypes = {

};

export default BaseForm;

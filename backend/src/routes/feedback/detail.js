/**
 * 反馈详情
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { Button, Row, Col, Form } from 'antd';
import { Link } from 'dva/router';
import moment from 'moment';
const FormItem = Form.Item;


const styles = {
	back: {
		marginLeft: '1em'
	},
	bv: {
		padding: '0 1em',
		textAlign: 'right',
		float: 'right'
	},
	hed: {
		borderBottom: '1px solid #eee',
		paddingBottom: '20px'
	},
	form: {
		padding: '40px 20px 15px 40px'
	}
};

class Detail extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {

		};
	}

	componentDidMount() {
		const { id, mobile } = this.props.params;
		this.props.dispatch({
			type: mobile == 'true' ? 'feedback/userdetail' : 'feedback/businessdetail',
			payload: this.props.params.id,
			// payload: {
			// 	id: this.props.params.id,
			// }
		});
	}

	render() {
		const { detailData } = this.props.feedback;
		const { mobile } = this.props.params;
		return (
			<div className="content-inner">
				<div style={styles.hed}>
					<h2>
						反馈详情
						<div style={styles.bv}>
							<Button style={styles.back} onClick={() => window.history.back()}>返回列表</Button>
						</div>
					</h2>
				</div>
				<div style={styles.form}>
					<Form>
						<Row>
							<Col span={8}>
								<FormItem label={mobile == 'true' ? '用户昵称：' : '系统用户呢称：'} labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
									<span>{detailData.nickName}</span>
								</FormItem>
							</Col>
							<Col span={8}>
								<FormItem label={mobile == 'true' ? '用户头像：' : '系统账号'} labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
									<span>{mobile == 'true' ? <img style={{ width: '50px' }} src={detailData.avatar} /> : detailData.recipientName}</span>
								</FormItem>
							</Col>
							<Col span={8}>
								<FormItem label="联系电话：" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
									<span>{detailData.mobile}</span>
								</FormItem>
							</Col>
						</Row>
						<Row>
							<Col span={24}>
								<FormItem label="内容：" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
									<span>{detailData.content}</span>
								</FormItem>
							</Col>
						</Row>
						<Row>
							<FormItem label="图片详情：" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
								{detailData.pictureUrl ? detailData.pictureUrl.split(';').map((v, i) => {
									return (
										<Col span={6} key={`${i}img`}>
											<img src={v} style={{ width: '90%' }} />
										</Col>
									);
								}) : null}
							</FormItem>

						</Row>
						<Row>
							<Col span={7}>
								<FormItem label="反馈时间">
									<span>{detailData.ctime ? moment(detailData.ctime).format('YYYY-MM-DD HH:mm:ss') : ''}</span>
								</FormItem>
							</Col>
						</Row>
					</Form>
				</div>
			</div>
		);
	}
}

Detail.propTypes = {

};

export default connect(({ feedback }) => ({ feedback }))(Detail);

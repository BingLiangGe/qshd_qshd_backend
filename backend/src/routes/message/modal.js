import React from 'react';
import PropTypes from 'prop-types';
import { Form, Input, Modal, Select, message } from 'antd';
import { Row, Col } from 'antd';
import moment from 'moment';
import _ from 'lodash';
require('./modal.less');


const FormItem = Form.Item;

const styles = {
	input: {
		marginBottom: '0'
	}
};

const formItemLayout = {
	labelCol: {
		span: 6,
	},
	wrapperCol: {
		span: 14,
	}
};

class MyModal extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {};
	}


	render() {
		const { data, handleCancel } = this.props;
		return (
			<Modal
				wrapClassName={'noOkBtn'}
				width={900}
				title={'消息详情'}
				visible={!!data}
				onCancel={handleCancel}
				cancelText={'关闭'}
			>
				<Row gutter={16}>
					<Col span={7} offset={1}>
						<FormItem label="发件人" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span>{data ? data.sentPerson : ''}</span>
						</FormItem>
					</Col>
					<Col span={7} offset={1}>
						<FormItem label="收件人" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span>{data ? data.recepit : ''}</span>
						</FormItem>
					</Col>
					<Col span={7} offset={1}>
						<FormItem label="接收时间" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span>{data ? moment(data.time).format('YYYY-MM-DD HH:mm:ss') : ''}</span>
						</FormItem>
					</Col>
				</Row>
				<Row gutter={16}>
					<Col span={24} offset={1}>
						<FormItem label="标题" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span>{data ? data.title : ''}</span>
						</FormItem>
					</Col>
				</Row>
				<Row gutter={16}>
					<Col span={22} offset={1}>
						<FormItem label="内容" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span>{data ? data.content : ''}</span>
						</FormItem>
					</Col>
				</Row>

			</Modal>
		);
	}
}

MyModal.propTypes = {
	data: PropTypes.object,
	onOk: PropTypes.func,
	handleCancel: PropTypes.func,
};

export default MyModal;

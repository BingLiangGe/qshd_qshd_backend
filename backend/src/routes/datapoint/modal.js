import React from 'react';
import PropTypes from 'prop-types';
import { Form, Input, Modal, Select, message } from 'antd';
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

	componentWillReceiveProps(nextProps) {
	}

	render() {
		const { showModal, handleCancel } = this.props;
		return (
			<Modal
				wrapClassName="orderDetailModel"
				width={700}
				title={'告警级别说明'}
				visible={showModal}
				onCancel={handleCancel}
				cancelText={'关闭'}
			>

			告警级别1：<br />
			1、系统将不推送设备故障信息<br /><br />

			告警级别2：<br />
			1、系统将会推送设备故障信息到设备负责人的系统账号<br /><br />

			告警级别3：<br />
			1、系统将会推送告警信息到设备负责人的系统账号，同时会推送到移动管理端<br /><br />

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

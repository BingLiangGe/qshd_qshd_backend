import React from 'react';
import PropTypes from 'prop-types';
import { Form, Modal, Row, Col } from 'antd';
import moment from 'moment';
import { timeToDes } from '../../utils/util';
import { isBoliweiVersion } from '../../components/permissionControl';
import { api as apiPaths } from '../../services/order';

require('./modal.less');


const FormItem = Form.Item;

class MyModal extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {};
	}

	render() {
		const { data = {}, handleCancel, isShowModal, permissions } = this.props;
		const time = data ? timeToDes(data.deviceUseTime) : [0, 0, 0];
		// const isBoliwei = isBoliweiVersion(permissions, apiPaths.query);
		const isBoliwei = true;
		return (
			<Modal
				wrapClassName="orderDetailModel"
				width={900}
				title={'订单详情'}
				visible={isShowModal}
				onCancel={handleCancel}
				cancelText={'关闭'}

			>t
				<Row gutter={16}>
					<Col span={4} offset={1}>
						<FormItem label="订单号" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span>{data.orderNo || '---'}</span>
						</FormItem>
					</Col>
					<Col span={4} offset={1}>
						<FormItem label="用户昵称" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span>{data.userName || '---'}</span>
						</FormItem>
					</Col>
					<Col span={4} offset={1}>
						<FormItem label="支付费用" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span>￥{data.pay || data.pay === 0 ? data.pay : '---'}</span>
						</FormItem>
					</Col>
					<Col span={5} offset={1}>
						<FormItem label="下单时间" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span>{data.orderTime ? moment(data.orderTime).format('YYYY-MM-DD HH:mm:ss') : '---'}</span>
						</FormItem>
					</Col>
				</Row>
				<Row gutter={16}>
					<Col span={4} offset={1}>
						<FormItem label="订单状态" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span>{data.orderStatus || '---'}</span>
						</FormItem>
					</Col>
					{isBoliwei ? (
						<Col span={4} offset={1}>
							<FormItem label="租借地点" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
								<span>{data.leaseLocation || '---'}</span>
							</FormItem>
						</Col>
					) : (
						<Col span={4} offset={1}>
							<FormItem label="设备使用时长" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
								<span>{`${time[0]}天${time[1]}小时${time[2]}分钟`}</span>
							</FormItem>
						</Col>
					)}
					<Col span={4} offset={1}>
						<FormItem label="支付方式" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span>{data.payType || '---'}</span>
						</FormItem>
					</Col>
					<Col span={4} offset={1}>
						<FormItem label="支付时间" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
							<span>{data.payTime ? moment(data.payTime).format('YYYY-MM-DD HH:mm:ss') : '---'}</span>
						</FormItem>
					</Col>
				</Row>
				<Row gutter={16}>
					{isBoliwei ? [
						<Col span={4} offset={1}>
							<FormItem label="电池条码" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
								<span>{data.barCode || '---'}</span>
							</FormItem>
						</Col>,
						<Col span={4} offset={1}>
							<FormItem label="归还地点" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
								<span>{data.returnPlace || '---'}</span>
							</FormItem>
						</Col>,
						<Col span={4} offset={1}>
							<FormItem label="归还时间" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
								<span>{data.returnTime || '---'}</span>
							</FormItem>
						</Col>
					] : [
						<Col span={4} offset={1}>
							<FormItem label="设备MAC" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
								<span>{data.deviceMac || '---'}</span>
							</FormItem>
						</Col>,
						<Col span={4} offset={1}>
							<FormItem label="投放点" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
								<span>{data.deviceLaunchArea || '---'}</span>
							</FormItem>
						</Col>,
						<Col span={4} offset={1}>
							<FormItem label="收费名称" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
								<span>{data.serviceMode || '---'}</span>
							</FormItem>
						</Col>,
						<Col span={4} offset={1}>
							<FormItem label="收费详情" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
								<span>{data.servicetype || '---'}</span>
							</FormItem>
						</Col>
					]}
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

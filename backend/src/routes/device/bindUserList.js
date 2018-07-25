/** 已绑定设备列表 */
import React, { Component } from 'react';
import { Table } from 'antd';
import { isSuccess } from '../../configs/error';
import device from '../../services/device';

const columns = [
	{
		title: '用户账号',
		dataIndex: 'accountNum',
		key: 'accountNum',
	},
	{
		title: '手机号',
		dataIndex: 'mobile',
		key: 'mobile'
	},
	{
		title: '绑定时间',
		dataIndex: 'ctime',
		key: 'ctime'
	},
	{
		title: '是否管理员',
		dataIndex: 'isManage',
		key: 'isManage',
		render: isManage => isManage ? '是' : '否'
	}
];

class BindUserList extends Component {
	state = {
		data: []
	}

	componentWillMount() {
		this.getData();
	}

	componentWillReceiveProps(nextProps) {
		if (nextProps.sno !== this.props.sno) {
			this.getData();
		}
	}

	async getData() {
		const { sno } = this.props;
		if (!sno) return;
		// const res = await device.getBindDeviceList({
		const res = await device.getDeviceBindUserList({
			query: { sno },
			size: 20,
			current: 1
		});
		console.log('res', res);
		if (isSuccess(res)) {
			this.setState({ data: res.data.records });
		}
	}

	render() {
		const { sno, ...props } = this.props;
		const { data } = this.state;
		return (
			<div>
				<Table
					dataSource={data}
					columns={columns}
					{...props}
					pagination={false}
					rowKey="id"
				/>
			</div>
		);
	}
}

export default BindUserList;

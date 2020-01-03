import React from 'react';
import PropTypes from 'prop-types';
import { Form, Input, Modal, Select, message } from 'antd';
import _ from 'lodash';
import { query } from '../../services/deviceLaunchArea';
import { isSuccess } from '../../configs/error';
import AreaSelect from '../../components/areaSelect';
import MapLocation from './mapLocation';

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
	},
	required: true
};

const keyToName = {
	name: '投放点名称',
	personInCharge: '所属负责人',
	mobile: '负责人联系电话',
	maintainerId: '维护人员',
	maintainerName: '维护人员名称',
	lat: '投放点经纬度',
	lng: '投放点经纬度',
	province: '所属行政区',
	city: '所属行政区',
	area: '所属行政区',
	address: '投放点地址',
	latitude: '投放点经纬度',
	longitude: '投放点经纬度'
};

const validateFun = {
	name: text => {
		return /^[\u4e00-\u9fa5a-zA-Z0-9]{1,40}$/.test(text) ? null : '投放点名称最多输入40个字符,且不能包含特殊字符';
	},
	personInCharge: text => {
		return /^[\u4e00-\u9fa5a-zA-Z0-9]{1,20}$/.test(text) ? null : '投放点负责人最多输入20个字符,且不能包含特殊字符';
	},
	mobile: text => {
		return /^1[3456789]\d{9}$/.test(text) ? null : '请填写合法手机号';
	},
	address: text => {
		return /^[\u4e00-\u9fa5a-zA-Z0-9]+$/.test(text) ? null : '地址不能包含特殊字符';
	}
};

class MyModal extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			name: '',
			personInCharge: '',
			mobile: '',
			maintainerId: '',
			maintainerName: '',
			address: '',
			error: {}
		};
	}

	componentWillReceiveProps(nextProps) {
		let { data } = nextProps;
		const { userList, dispatch } = nextProps;
		if (data !== this.props.data) {
			data = data || {};
			this.setState({
				name: data.name,
				personInCharge: data.personInCharge,
				mobile: data.mobile,
				maintainerId: data.maintainerId,
				maintainerName: data.maintainerName,
				address: data.address,
				error: {}
			});
			this.area ? this.area.setValue([]) : null;
			this.map ? this.map.setData({ value: [], inputValue: '' }) : null;
		}
		if (!this.props.data && data && !this.getUserList) {
			this.getUserList = true;
			dispatch({ type: 'deviceLaunchArea/maintainerList' });
		}
	}

	componentDidUpdate(prevProps, prevState) {
		const { error } = this.state;
		if (this.state !== prevState && error === prevState.error) {
			this.validateData();
		}
	}

	onOk = async () => {
		const { onOk, data } = this.props;

		const d = this.validateData();
		if (!d) return;

		const res = await query({ query: { name } });
		if (isSuccess(res)) {
			const list = res.data.records;
			if (list.find(l => l.name === name && l.id !== data.id)) {
				message.error('投放点名称已存在');
				return;
			}
		}
		onOk(d);
	}

	getFormItemProps(key) {
		const { error } = this.state;
		return {
			hasFeedback: true,
			...formItemLayout,
			help: error[key],
			validateStatus: error[key] ? 'error' : null
		};
	}

	validateData() {
		const { name, personInCharge, mobile, maintainerId, maintainerName, address, error } = this.state;
		const [longitude, latitude] = this.map.getValue();
		const labels = this.area.getValue();
		const [province, city, area] = labels;
		const d = {
			name,
			personInCharge,
			mobile,
			maintainerId,
			maintainerName,
			province,
			city,
			area,
			address,
			longitude,
			latitude
		};
		const newError = {};
		const keys = ['maintainerId', 'maintainerName', 'area'];// 非必填的字段
		Object.keys(d).forEach(k => {
			const value = d[k];
			if (!keys.includes(k) && !value) {
				newError[k] = `${keyToName[k]}为必填项`;
			} else if (value && validateFun[k]) {
				newError[k] = validateFun[k](value);
			}
		});
		this.setState({ error: newError });
		if (Object.keys(newError).some(k => newError[k])) {
			return;
		}
		return d;
	}

	inputChange = e => {
		const key = e.target.name;
		const state = { [key]: e.target.value };
		this.setState(state);
	}

	maintainerChange = id => {
		if (!id) {
			this.setState({ maintainerId: '', maintainerName: undefined });
			return;
		}
		const { userList } = this.props;
		const maintainerName = userList.find(u => u.id === id).name;
		this.setState({ maintainerId: id, maintainerName });
	}

	nameChange = e => {
		const { error } = this.state;
		const state = { name: e.target.value, error: { ...error } };
		state.error.name = validateFun.name(state.name);
		this.setState(state);
	}

	render() {
		const { name, personInCharge, mobile, maintainerId, address, error } = this.state;
		const { data, handleCancel, userList } = this.props;
		return (
			<Modal
				title="添加投放点"
				visible={!!data}
				onOk={this.onOk}
				onCancel={handleCancel}
			>
				<Form layout="horizontal">
					<FormItem label="投放点名称" {...this.getFormItemProps('name')}>
						<Input value={name} onChange={this.nameChange} placeholder="请输入投放点名称" />
					</FormItem>
					<FormItem label="所属行政区" {...this.getFormItemProps('city')}>
						<AreaSelect
							ref={d => this.area = d}
							onChange={() => this.setState({ error: { ...error, city: null, province: null } })}
							placeholder="请选择所属行政区"
						/>
					</FormItem>
					<FormItem label="投放点地址" {...this.getFormItemProps('address')}>
						<Input value={address} onChange={this.inputChange} name="address" placeholder="请输入投放点地址" />
					</FormItem>
					<FormItem label="投放点经纬度" {...this.getFormItemProps('longitude')}>
						<MapLocation
							ref={d => this.map = d}
							onChange={() => this.setState({ error: { ...error, longitude: null, latitude: null } })}
							visible={!!data}
						/>
					</FormItem>
					<FormItem label="所属负责人" {...this.getFormItemProps('personInCharge')}>
						<Input value={personInCharge} onChange={this.inputChange} name="personInCharge" placeholder="请输入所属负责人" />
					</FormItem>
					<FormItem label="负责人联系电话" {...this.getFormItemProps('mobile')} >
						<Input value={mobile} onChange={this.inputChange} name="mobile" placeholder="请输入负责人联系电话" />
					</FormItem>
					<FormItem label="维护人员" hasFeedback {...formItemLayout} required={false}>
						<Select onChange={this.maintainerChange} value={maintainerId} placeholder="请选择维护人员">
							<Option value={0}>置空</Option>
							{userList.map(k => <Option value={k.id}>{k.name}</Option>)}
						</Select>
					</FormItem>
				</Form>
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

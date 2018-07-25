/**
 * 详情中的基本信息
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Form, Input, Select, Button } from 'antd';
import MyModal from './modal';
import AreaSelect from '../../components/areaSelect';
import MapLocation from './mapLocation';

const FormItem = Form.Item;
const Option = Select.Option;

const formItemLayout = {
	labelCol: {
		span: 6,
	},
	wrapperCol: {
		span: 14,
	}
};

const styles = {
	bv: {
		textAlign: 'right'
	},
	but: {
		marginRight: '1em'
	}
};

class BaseForm extends MyModal {
	constructor(props, context) {
		super(props, context);
		const { data: { name, personInCharge, mobile, maintainerId, maintainerName, address } } = props;
		this.state = {
			name,
			personInCharge,
			mobile,
			maintainerId,
			maintainerName,
			address,
			error: {}
		};
	}

	mapLocationRef = d => {
		if (!d) return;
		const { data: { latitude, longitude } } = this.props;
		this.map = d;
		this.map.setData({ value: [longitude, latitude] });
	}

	areaSelectRef = d => {
		if (!d) return;
		const { data: { province, city, area } } = this.props;
		this.area = d;
		this.area.setValue([province, city, area]);
	}

	render() {
		const { name, personInCharge, mobile, maintainerId, maintainerName, address } = this.state;
		const { userList, data } = this.props;
		if (!userList.length || !userList.find(v => v.id === maintainerId)) {
			userList.push({ id: maintainerId, name: maintainerName });
		}
		return (
			<div>
				<Form layout="horizontal">
					<FormItem label="投放点名称" {...this.getFormItemProps('name')}>
						<Input value={name} onChange={e => this.setState({ name: e.target.value })} />
					</FormItem>
					<FormItem label="所属行政区" {...this.getFormItemProps('city')}>
						<AreaSelect ref={this.areaSelectRef} />
					</FormItem>
					<FormItem label="投放点地址" {...this.getFormItemProps('address')}>
						<Input value={address} onChange={e => this.setState({ address: e.target.value })} />
					</FormItem>
					<FormItem label="投放点经纬度" {...this.getFormItemProps('longitude')}>
						<MapLocation
							ref={this.mapLocationRef}
						/>
					</FormItem>
					<FormItem label="所属负责人" {...this.getFormItemProps('personInCharge')}>
						<Input value={personInCharge} onChange={e => this.setState({ personInCharge: e.target.value })} />
					</FormItem>
					<FormItem label="负责人联系电话" {...this.getFormItemProps('mobile')}>
						<Input value={mobile} onChange={e => this.setState({ mobile: e.target.value })} />
					</FormItem>
					<FormItem label="维护人员" hasFeedback {...formItemLayout}>
						<Select onChange={this.maintainerChange} value={maintainerId}>
							<Option value={0}>置空</Option>
							{userList.map(k => <Option value={k.id}>{k.name}</Option>)}
						</Select>
					</FormItem>
					{
						data.id ? <FormItem label="当前归属" hasFeedback {...formItemLayout}>
							{data.currentOwner}
						</FormItem> : null
					}
					<div style={styles.bv}>
						<Button onClick={this.onOk} style={styles.but} type="primary">确定</Button>
						<Button onClick={() => window.history.back()} style={styles.but} >取消</Button>
					</div>
				</Form>
			</div>
		);
	}
}

BaseForm.propTypes = {

};

export default BaseForm;

/**
 * 分润规则基本信息
 */
import React, { Component } from 'react';
import { Form, Input, Col, Row, Select, DatePicker } from 'antd';
import { getSonOperators } from '../../../services/operator';
import { nameIsExist } from '../../../services/shareBenefitRule';
import { isSuccess } from '../../../configs/error';


const FormItem = Form.Item;

export const frequencys = [
	{ value: 'DAY', name: '每日' },
	{ value: 'WEEK', name: '每周' },
	{ value: 'MONTH', name: '每月' },
	{ value: 'YEAR', name: '每年' }
];

class BaseInfo extends Component {
	state = {
		operators: []
	}

	async componentWillMount() {
		const res = await getSonOperators();
		if (isSuccess(res)) {
			this.setState({ operators: res.data || [] });
		}
	}

	async checkName(rule, name, callback) {
		if (!name) return callback();
		const data = {
			name
		};
		if (this.props.id) {
			data.id = this.props.id;
		}
		const res = await nameIsExist(data);
		if (isSuccess(res) && !res.data) {
			callback();
		} else {
			callback(true);
		}
	}

	render() {
		const { data = {}, form: { getFieldDecorator }, operatorChange } = this.props;
		const { operators } = this.state;
		return (
			<Form>
				<Row gutter={16}>
					<Col span={6}><FormItem label="分润规则名称" hasFeedback >
						{getFieldDecorator('ruleName', {
							initialValue: data.ruleName,
							rules: [
								{
									required: true,
									message: '请输入分润规则名称',
								},
								{
									pattern: /^[\u4e00-\u9fa5a-zA-Z0-9]{2,18}$/,
									message: '请输入2-18个字符（只能包含中文，英文字母、数字）'
								},
								{
									validator: this.checkName.bind(this),
									message: '该名称已存在'
								}
							],
						})(<Input placeholder="请输入分润规则名称" />)}
					</FormItem></Col>
					<Col span={6}><FormItem label="分润对象" hasFeedback >
						{getFieldDecorator('operatorId', {
							initialValue: data.operatorName,
							rules: [
								{
									required: true,
									message: '请选择分润对象',
								}
							],
						})(<Select placeholder="请选择分润对象" onChange={id => operatorChange(operators.find(o => o.sysAccountId === id))} disabled={!!data.ruleId}>
							{operators.map(o => <Option value={o.sysAccountId}>{o.name}</Option>)}
						</Select>)}
					</FormItem></Col>
					<Col span={6}><FormItem label="对账单首次生成时间" hasFeedback >
						{getFieldDecorator('startTime', {
							initialValue: data.startTime,
							rules: [
								{
									required: true,
									message: '请选择对账单首次生成时间',
								}
							],
						})(<DatePicker
							placeholder="对账单首次生成时间"
							style={{ width: '100%' }}
							disabledDate={current => current && current.valueOf() < Date.now()}
						/>)}
					</FormItem></Col>
					<Col span={6}><FormItem label="对账单生成频率" hasFeedback >
						{getFieldDecorator('frequency', {
							initialValue: data.frequency,
							rules: [
								{
									required: true,
									message: '请选择对账单生成频率',
								}
							],
						})(<Select placeholder="请选择对账单生成频率">{frequencys.map(o => <Option value={o.value}>{o.name}</Option>)}</Select>)}
					</FormItem></Col>
				</Row>
			</Form>
		);
	}
}

const BaseForm = Form.create()(BaseInfo);

BaseForm.prototype.getValue = function () {
	const { data = {} } = this.props;
	return new Promise((res, ret) => {
		this.validateFields((err, valueObj) => {
			if (err) return res();
			valueObj.startTime = valueObj.startTime.format('YYYY-MM-DD');
			data.id ? valueObj.id = data.id : null;
			res(valueObj);
		});
	});
};

export default BaseForm;

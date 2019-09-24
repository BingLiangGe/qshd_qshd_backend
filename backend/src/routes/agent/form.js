/**
 * 添加和详情表单
 */
import React, { Component } from 'react';
import { Form, Input, Select, Row, Col, Icon, Tooltip } from 'antd';
import moment from 'moment';
import { pwdExp, mobileExp } from '../../utils/regExp';

const FormItem = Form.Item;
const Option = Select.Option;

const formItemLayout = {
	labelCol: {
		span: 6,
	},
	wrapperCol: {
		span: 14,
	},
};

const styles = {
	row: {
		borderTop: '1px solid #ccc',
		padding: '8px'
	},
	title: {
		fontSize: '15px',
		marginBottom: '1em'
	},
	icon: {
		marginLeft: '5px'
	}
};

class BaseForm extends Component {
	state = {
		recorded: 0
	}

	componentDidMount() {
		const { item } = this.props;
		item.roleIds ? this.ruleChange(item.roleIds[0]) : null;
	}

	componentWillReceiveProps(nextProps) {
		const { item: { shareBenefitType } } = nextProps;
		shareBenefitType ? this.setState({ recorded: shareBenefitType }) : null;
	}

	componentDidUpdate(prevProps) {
		const { item } = this.props;
		if (prevProps.item !== item && item.roleIds) this.ruleChange(item.roleIds[0]);
	}

	ruleChange = id => {
		const { roles } = this.props;
		const target = roles.find(r => r.id === id);
		target ? this.setState({ recorded: target.shareBenefitType }) : null;
	}

	pswValidator = (rule, value, callback) => {
		const { item } = this.props;
		if (item.password === value || pwdExp.exp.test(value)) callback();
		else callback(true);
	}

	render() {
		const { item = {}, roles, form: { getFieldDecorator }, mode } = this.props;
		const { recorded } = this.state;
		const ext = item.ext || {};
        const newRoles = roles && roles.length === 1 ? roles[0].id : (item.roleIds && item.roleIds.length ? item.roleIds[0] : null)
		return (
			<Form layout="horizontal">
				<Row gutter={16}>
					<Col span={12}><FormItem label="账号" hasFeedback {...formItemLayout}>
						{getFieldDecorator('username', {
							initialValue: item.username,
							rules: [
								{
									required: true,
									message: '请输入登录账号!',
								},
								{
									pattern: /^[a-zA-Z0-9_]{5,18}$/,
									message: '请输入5-18个字符（只能包含英文字母、数字、“_”（下划线））'
								}
							],
						})(<Input disabled={!!item.id} placeholder="请输入登录账号" />)}
					</FormItem></Col>
					<Col span={12}><FormItem label="密码" hasFeedback {...formItemLayout}>
						{getFieldDecorator('password', {
							initialValue: item.password,
							rules: [
								{
									required: true,
									message: '请输入密码!',
								},
								{
									validator: this.pswValidator,
									message: pwdExp.des
								}
							],
						})(<Input prefix={<Icon type="lock" style={{ fontSize: 13 }} />} type="password" placeholder="请输入密码" />)}
					</FormItem></Col>
					<Col span={12}><FormItem label="所属角色" hasFeedback {...formItemLayout}>
						{getFieldDecorator('roleIds', {
							initialValue: newRoles,
							rules: [
								{
									required: true,
									message: '请选择角色!',
								},
							]
						})(<Select onChange={this.ruleChange}>{roles.map(r => <Option value={r.id}>{r.roleName}</Option>)}</Select>)}
					</FormItem></Col>
					<Col span={12}><FormItem label="昵称" hasFeedback {...formItemLayout}>
						{getFieldDecorator('nickName', {
							initialValue: item.nickName,
							rules: [
								{
									pattern: /^[\u4e00-\u9fa5a-zA-Z0-9]{0,20}$/,
									message: '最多输入20个字符，只能输入中文、数字或英文字母'
								}
							]
						})(<Input placeholder="请输入用户昵称" />)}
					</FormItem></Col>
					<Col span={12}><FormItem label="手机" hasFeedback {...formItemLayout}>
						{getFieldDecorator('mobile', {
							initialValue: item.mobile,
							rules: [
								{
									required: true,
									pattern: mobileExp.exp,
									message: mobileExp.des,
								},
							],
						})(<Input placeholder="请输入手机号" />)}
					</FormItem></Col>
					<Col span={12}><FormItem label="状态" hasFeedback {...formItemLayout}>
						{getFieldDecorator('isEnable', {
							initialValue: item.isEnable,
							rules: [
								{
									required: true,
									message: '请选择状态!',
								},
							]
						})(<Select ><Option value={1}>启用</Option><Option value={0}>禁用</Option></Select>)}
					</FormItem></Col>
				</Row>
			</Form>
		);
	}
}

const baseForm = Form.create()(BaseForm);

baseForm.prototype.getValue = function () {
	const { item = {} } = this.props;
	const valueObj = this.getFieldsValue();
	item.id ? valueObj.id = item.id : null;
	const ext = {};
	const extKey = 'ext_';
	for (const k in valueObj) {
		if (k.indexOf(extKey) === 0) {
			const key = k.replace(extKey, '');
			valueObj[k] ? ext[key] = valueObj[k] : null;
			delete valueObj[k];
		}
	}
	valueObj.ext = ext;
	valueObj.roleIds ? valueObj.roleIds = [valueObj.roleIds] : null;
	if (item.password === valueObj.password) delete valueObj.password;
	return valueObj;
};

export default baseForm;

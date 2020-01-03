/**
 *企业基本信息
 */
import React, { Component } from 'react';
import { Form, Input, Col, Row, Button } from 'antd';
import AreaSelect, { municipality } from '../../components/areaSelect';
import { api } from '../../services/operator';
import Pc, { isReleaseVersion } from '../../components/permissionControl';
import { connect } from 'dva';

const FormItem = Form.Item;

const styles = {
	but: { marginLeft: '1em' }
};

@connect(({ app }) => ({ user: app.user }))
class BaseInfo extends Component {

	checkArea = (rule, [a, b, c], callback) => {
		if (a && b) {
			if (municipality.includes(a)) {
				callback();// 正常
			} else if (c) {
				callback();// 正常
			} else callback(true);
		} else {
			callback(true);
		}
	}

	render() {
		const { data = {}, form: { getFieldDecorator, setFieldsValue }, user: { permissions = [] } } = this.props;
		const isRelease = isReleaseVersion(permissions, api.detail);
		return (
			<Form>
				<Row gutter={16}>
					<Col span={8}>
						<FormItem label="企业名称" hasFeedback >
							{getFieldDecorator('companyName', {
								initialValue: data.companyName,
								rules: [
									{
										required: true,
										message: '请输入企业名称',
									},
									{
										pattern: /^[\u4e00-\u9fa5a-zA-Z0-9]{1,40}$/,
										message: '最多输入40个字符，只能输入中文、数字或英文字母'
									}
								],
							})(<Input placeholder="请输入企业名称" />)}
						</FormItem>
					</Col>
					<Col span={8}>
						<FormItem label="所属行政区" hasFeedback >
							{getFieldDecorator('areaArr', {
								initialValue: data.areaArr,
								rules: [
									{
										required: true,
										message: '请选择所属行政区',
									},
									{
										validator: this.checkArea,
										message: '请选择到区级'
									}
								],
							})(<AreaSelect ref={d => this.area = d} onChange={areaArr => setFieldsValue({ areaArr })} placeholder="请选择所属省市区" />)}
						</FormItem>
					</Col>
					<Col span={8}>
						<FormItem label="详细地址" hasFeedback >
							{getFieldDecorator('address', {
								initialValue: data.address,
								rules: [
									{
										required: true,
										message: '请输入详细地址',
									}
								],
							})(<Input placeholder="请输入详细地址" />)}
						</FormItem>
					</Col>
					<Col span={8}>
						<FormItem label="联系人姓名" hasFeedback >
							{getFieldDecorator('companyUsername', {
								initialValue: data.companyUsername,
								rules: [
									{
										required: true,
										message: '请输入联系人姓名',
									},
									{
										pattern: /^[\u4e00-\u9fa5a-zA-Z0-9]{1,20}$/,
										message: '最多输入20个字符，只能输入中文、数字或英文字母'
									}
								],
							})(<Input placeholder="请输入联系人姓名" />)}
						</FormItem>
					</Col>
					<Col span={8}>
						<FormItem label="联系人手机" hasFeedback >
							{getFieldDecorator('companyMobile', {
								initialValue: data.companyMobile,
								rules: [
									{
										required: true,
										pattern: /^1[3456789]\d{9}$/,
										message: '请输入正确的手机号码!',
									}
								],
							})(<Input placeholder="请输入联系人手机" />)}
						</FormItem>
					</Col>
					<Col span={8}>
						<FormItem label="企业员工单人押金总额" hasFeedback >
							{getFieldDecorator('depositSingle', {
								initialValue: JSON.stringify(data) !== "{}" ? data.depositSingle : "200",
								rules: [
									{
										required: true,
										pattern: /^(\d)*$/,
										message: '请输入正确的企业员工单人押金总额!',
									}
								],
							})(<Input placeholder="请输入企业员工单人押金总额" />)}
						</FormItem>
					</Col>
					<Col span={8}>
						<FormItem label="单次扣除保证金金额" hasFeedback >
							{getFieldDecorator('loseDeduction', {
								initialValue:  JSON.stringify(data) !== "{}" ? data.depositLose : "399",
								rules: [
									{
										required: true,
										pattern: /^(\d)*$/,
										message: '请输入正确的单次扣除保证金金额!',
									}
								],
							})(<Input placeholder="请输入单次扣除保证金金额" />)}
						</FormItem>
					</Col>
					{/*<Col span={8}>*/}
					{/*	<FormItem label="单次扣除保证金金额(4814电池)" hasFeedback >*/}
					{/*		{getFieldDecorator('depositLoseOneFour', {*/}
					{/*			initialValue: data.depositLose,*/}
					{/*			rules: [*/}
					{/*				{*/}
					{/*					required: true,*/}
					{/*					pattern: /^(\d)*$/,*/}
					{/*					message: '请输入正确的单次扣除保证金金额!',*/}
					{/*				}*/}
					{/*			],*/}
					{/*		})(<Input placeholder="请输入单次扣除保证金金额" />)}*/}
					{/*	</FormItem>*/}
					{/*</Col>*/}
					<Col span={8}>
						<FormItem label="最低保证金金额" hasFeedback >
							{getFieldDecorator('depositMininum', {
								initialValue: JSON.stringify(data) !== "{}" ? data.depositMininum : "6000",
								rules: [
									{
										required: true,
										pattern: /^(\d)*$/,
										message: '请输入正确的最低保证金金额!',
									}
								],
							})(<Input placeholder="请输入最低保证金金额" />)}
						</FormItem>
					</Col>
					{data.id ? [
						<Col style={{ minHeight: '88.5px' }} span={8}>
							<FormItem label="代理商状态" hasFeedback >
								{data.statusDesc || '未知'}
								{
									data.status !== 1 ? (
										<Button type="primary" size="small" style={styles.but} onClick={this.props.switch}>{data.status === 3 ? '恢复运营' : '暂停运营'}</Button>
									) : null
								}
							</FormItem>
						</Col>,
						<Col span={8}>
							<FormItem label="设备数量" hasFeedback >
								{data.deviceCount || 0}
							</FormItem>
						</Col>,
						<Col span={isRelease ? 8 : 0}>
							{isRelease &&
								<FormItem label="运营商数量" hasFeedback >
									{data.operatorCount || 0}
								</FormItem>}
						</Col>,
						<Col span={8}>
							<FormItem label={isRelease ? '创建者' : '上级经销商'} hasFeedback >
								{data.sysUserName || '未知'}
							</FormItem>
						</Col>
					] : null}
				</Row>
			</Form>
		);
	}
}

const BaseForm = Form.create()(BaseInfo);

BaseForm.prototype.getValue = function () {
	const { data = {} } = this.props;
	const valueObj = this.getFieldsValue();
	const [province, city, area] = valueObj.areaArr || [];
	delete valueObj.areaArr;
	valueObj.province = province;
	valueObj.city = city;
	valueObj.area = area;
	data.id ? valueObj.id = data.id : null;
	return valueObj;
};

export default BaseForm;

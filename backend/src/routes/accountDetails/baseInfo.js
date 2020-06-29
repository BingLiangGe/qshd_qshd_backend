/**
 *企业基本信息
 */
import React, { Component } from 'react';
import { Form, Input, Col, Row, Button, Radio } from 'antd';
import AreaSelect, { municipality } from '../../components/areaSelect';
import { api } from '../../services/operator';
import Pc, { isReleaseVersion } from '../../components/permissionControl';
import { connect } from 'dva';
import classes from './add.less'

const FormItem = Form.Item;
const RadioGroup = Radio.Group;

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
		const { data = {}, form: { getFieldDecorator, setFieldsValue, getFieldValue }, user: { permissions = [] }, isEdit } = this.props;
		const isRelease = isReleaseVersion(permissions, api.detail);
		// const delayDeposit = getFieldValue('delayDeposit');
		const {delayDeposit} = data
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
							})(<Input placeholder="请输入企业名称" disabled={isEdit}/>)}
						</FormItem>
					</Col>
					<Col span={8}>
						<FormItem label="所属行政区" hasFeedback >
							{getFieldDecorator('areaArr', {
								initialValue: data.areaArr || [],
								rules: [
									{
										required: true,
										message: '请选择所属行政区',
									},
									// {
									// 	validator: this.checkArea,
									// 	message: '请选择到区级'
									// }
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
					{/* <Col span={8}>
						<FormItem label="单次扣除保证金金额" hasFeedback >
							{getFieldDecorator('loseDeduction', {
								initialValue: JSON.stringify(data) !== "{}" ? data.depositLose : "399",
								rules: [
									{
										required: true,
										pattern: /^(\d)*$/,
										message: '请输入正确的单次扣除保证金金额!',
									}
								],
							})(<Input placeholder="请输入单次扣除保证金金额" />)}
						</FormItem>
					</Col> */}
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
					<Col span={8}>
						<FormItem label="丢失电池扣费" hasFeedback >
							{getFieldDecorator('loseDeduction', {
								initialValue: data.loseDeduction,
								rules: [
									{
										required: true,
										message: '请输入正确的丢失电池扣费!',
									}
								],
							})(<Input placeholder="请输入丢失电池扣费" />)}
						</FormItem>
					</Col>
					<Col span={8}>
						<FormItem label="是否延押" hasFeedback >
							{getFieldDecorator('delayDeposit', {
								initialValue: data.delayDeposit,
								rules: [
									{
										required: true,
										message: '请选择是否延押!',
									}
								],
							})(<RadioGroup >
								<Radio value={0}>否</Radio>
								<Radio value={1}>是</Radio>
							</RadioGroup>)}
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
					<Col span={24}></Col>
					{
						delayDeposit === 1 ? [
							<Col span={8}>
								<FormItem label="延押周期" hasFeedback >
									{getFieldDecorator('delayCycle', {
										initialValue: data.delayCycle,
										rules: [
											{
												required: true,
												pattern: /^(\d)*$/,
												message: '请输入正确的延押周期!',
											}
										],
									})(<Input placeholder="请输入延押周期" />)}
									<span className={classes.unit}>天</span>
								</FormItem>
							</Col>,
							<Col span={16} style={{height: 64, marginBottom: 24, lineHeight: '110px'}}>说明：可享受延押周期，延押期满后，骑手/企业需缴纳押金定价的补交押金。</Col>,
							<Col span={8}>
								<FormItem label="延押人数" hasFeedback >
									{getFieldDecorator('delayPeopleNum', {
										initialValue: data.delayPeopleNum,
										rules: [
											{
												required: true,
												pattern: /^(\d)*$/,
												message: '请输入正确的延押人数!',
											}
										],
									})(<Input placeholder="请输入延押人数" />)}
								</FormItem>
							</Col>,
							<Col span={16} style={{height: 64, marginBottom: 24, lineHeight: '110px'}}>说明：当前企业账号可享受延押服务的用户数。</Col>,
							<Col span={8}>
								<FormItem label="延押服务费" hasFeedback >
									{getFieldDecorator('delayMoney', {
										initialValue: data.delayMoney,
										rules: [
											{
												required: true,
												pattern: /^(\d)*$/,
												message: '请输入正确的延押服务费!',
											}
										],
									})(<Input placeholder="请输入延押服务费" />)}
									<span className={classes.unit}>元/人</span>
								</FormItem>
							</Col>,
							<Col span={16} style={{height: 64, marginBottom: 24, lineHeight: '110px'}}>说明：设定骑手为延押所需缴纳的延押服务费。</Col>
						] : null
					}
					{/* {data.id ? [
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
					] : null} */}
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

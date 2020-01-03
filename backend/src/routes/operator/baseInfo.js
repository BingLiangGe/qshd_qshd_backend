/**
 * 运营商基本信息
 */
import React, { Component } from 'react';
import { Form, Input, Col, Row, Button } from 'antd';
import AreaSelect, { municipality } from '../../components/areaSelect';

const FormItem = Form.Item;

const styles = {
	but: { marginLeft: '1em' }
};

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
		const { data = {}, form: { getFieldDecorator, setFieldsValue } } = this.props;
		return (
			<Form>
				<Row gutter={16}>
					<Col span={8}><FormItem label="运营商名称" hasFeedback >
						{getFieldDecorator('name', {
							initialValue: data.name,
							rules: [
								{
									required: true,
									message: '请输入运营商名称',
								},
								{
									pattern: /^[\u4e00-\u9fa5a-zA-Z0-9]{1,40}$/,
									message: '最多输入40个字符，只能输入中文、数字或英文字母'
								}
							],
						})(<Input placeholder="请输入运营商名称" />)}
					</FormItem></Col>
					<Col span={8}><FormItem label="所属行政区" hasFeedback >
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
					</FormItem></Col>
					<Col span={8}><FormItem label="详细地址" hasFeedback >
						{getFieldDecorator('address', {
							initialValue: data.address,
							rules: [
								{
									required: true,
									message: '请输入详细地址',
								}
							],
						})(<Input placeholder="请输入详细地址" />)}
					</FormItem></Col>
					<Col span={8}><FormItem label="联系人姓名" hasFeedback >
						{getFieldDecorator('contact', {
							initialValue: data.contact,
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
					</FormItem></Col>
					<Col span={8}><FormItem label="联系人手机" hasFeedback >
						{getFieldDecorator('mobile', {
							initialValue: data.mobile,
							rules: [
								{
									required: true,
									pattern: /^1[3456789]\d{9}$/,
									message: '请输入正确的手机号码!',
								}
							],
						})(<Input placeholder="请输入联系人手机" />)}
					</FormItem></Col>
					{data.id ? [
						<Col span={8}><FormItem label="运营商状态" hasFeedback >
							{data.statusDesc || '未知'}
							{
								data.status !== 1 ? (
									<Button type="primary" size="small" style={styles.but} onClick={this.props.switch}>{data.status === 3 ? '恢复运营' : '暂停运营'}</Button>
								) : null
							}
						</FormItem></Col>,
						<Col span={8}><FormItem label="设备数量" hasFeedback >
							{data.deviceCount || 0}
						</FormItem></Col>,
						<Col span={8}><FormItem label="投放点数量" hasFeedback >
							{data.launchAreaCount || 0}
						</FormItem></Col>,
						<Col span={8}><FormItem label="创建者" hasFeedback >
							{data.sysUserName || '未知'}
						</FormItem></Col>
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

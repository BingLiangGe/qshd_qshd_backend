import React, { Component } from 'react';
import _ from 'lodash';
import { Button, Form, Row, Col, Input, Select, Table, message, InputNumber } from 'antd';
import getPagination from '../../../components/pagination';
import { getBenefitRange } from '../../../services/shareBenefitRule';
import { isSuccess } from '../../../configs/error';
import s from './detail.less';

const FormItem = Form.Item;

const styles = {
	main: {
		border: '1px solid #ccc',
		borderRadius: '4px',
		marginTop: '16px'
	},
	title: {
		borderBottom: '1px solid #ccc',
		fontSize: '16px',
		padding: '16px'
	},
	right: {
		float: 'right'
	},
	save: {
		marginLeft: '1em'
	},
	content: {
		padding: '16px'
	},
	select: {
		width: '100%'
	},
	but: {
		display: 'block',
		margin: '1em 0',
		width: '100%'
	},
	row: {
		display: 'flex',
		alignItems: 'center'
	},
	col: {
		flexGrow: 0,
		flexShrink: 0,
		width: 'auto'
	}
};

const types = [
	{ value: 'ALL', name: '所有设备' },
	{ value: 'SINGLE', name: '个别设备' }
];

const columns = [
	{ title: '设备序列号', dataIndex: 'sno', key: 'sno' },
	{ title: '设备名称', dataIndex: 'name', key: 'name' },
	{ title: '投放点', dataIndex: 'launchAreaName', key: 'launchAreaName' }
];

const selectColumns = [
	{ title: '设备序列号', dataIndex: 'sno', key: 'sno' },
	{ title: '设备名称', dataIndex: 'deviceName', key: 'name' },
	{ title: '投放点', dataIndex: 'launchArea', key: 'launchAreaName' }
];

class Rule extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			allKeys: [],
			selectedKeys: [],
			range: { max: 100, min: 0 }
		};
		this.deviceList = props.data.ruleDetailDeviceDtoList || []; // 最初的设备
	}

	componentWillReceiveProps(nextProps) {
		const { selectedSno } = nextProps;
		const { allKeys } = this.state;
		if (selectedSno !== this.props.selectedSno) {
			this.setState({
				allKeys: allKeys.filter(s => !selectedSno.includes(s))
			});
		}
	}

	async componentDidUpdate(prevProps, prevState) {
		const { data: { ruleDetailDeviceDtoList: newList }, sysAccountId, form: { validateFields, getFieldValue, setFieldsValue, setFields } } = this.props;
		const { data: { ruleDetailDeviceDtoList: oldList } } = prevProps;
		const snoList = newList.map(d => d.sno);
		if (!_.isEqual(snoList, oldList.map(d => d.sno))) {
			const res = await getBenefitRange({
				sysAccountId,
				sno: snoList
			});
			if (isSuccess(res)) {
				this.setState({ range: res.data }, () => {
					const { max, min } = res.data;
					const sharePercentage = getFieldValue('sharePercentage');
					this.rangeValidator(null, sharePercentage, e => {
						if (e)setFields({ sharePercentage: { errors: [`分润比例需要在${min}到${max}之间，且最多2位小数`] } });
					});
				});
			}
		}
	}

	onSelect = keys => {
		const { selectedSno } = this.props;

		this.setState({ allKeys: keys.filter(k => !selectedSno.includes(k)) });
	}

	getClassName = device => {
		const { selectedSno } = this.props;
		return selectedSno.includes(device.sno) ? s.disabled : '';
	}

	moveIn = () => {
		const { moveIn, index } = this.props;
		const { allKeys } = this.state;
		moveIn(index, allKeys);
	}

	moveOut = () => {
		const { moveOut, index } = this.props;
		const { selectedKeys } = this.state;
		moveOut(index, selectedKeys);
		this.setState({ selectedKeys: [] });
	}

	resetKeys = () => {
		const { setMoveIn, index } = this.props;
		setMoveIn(index, this.deviceList.map(d => d.sno));
	}

	save = () => {
		const { form: { validateFields, getFieldsValue }, index, data, setData } = this.props;
		const valueObj = getFieldsValue();
		validateFields((errors) => {
			if (errors) {
				return;
			}
			valueObj.ruleDetailId = data.ruleDetailId;
			setData(index, valueObj);
			message.info('已暂存');
		});

		// if (valueObj.ruleDetailId) { // 更新
		// 	const newList = data.ruleDetailDeviceDtoList;// 操作后的新设备列表
		// 	const removeList = this.deviceList.filter(device => !newList.find(d => d.sno === device.sno));// 新设备列表中找不到的，是需要被删除的
		// 	const addList = newList.filter(device => !this.deviceList.find(d => d.sno === device.sno));// 原设备列表找不到的，是需要被添加的
		// 	addList.forEach(d => delete d.ruleDetailDeviceId);// 理论上不会有id，预防奇怪的万一
		// 	valueObj.updateRuleDetailDeviceDtoList = addList.concat(removeList);
		// }
	}

	rangeValidator = (r, v, cb) => {
		const { data = {} } = this.props;
		const range = data.devicePercentageRange || this.state.range;
		const min = _.get(range, 'min', 0);
		const max = _.get(range, 'max', 100);
		if (v < min || v > max || /\.\d{3}/.test(v.toString()))cb(true);
		else cb();
	}

	render() {
		const { allKeys, selectedKeys } = this.state;
		const {
			data = {}, pagination, form: { getFieldDecorator }, devices,
			setData, index, single, cancel, selectedSno, ruleDetailNameChange, sharePercentageChange,
			nameValidator
		} = this.props;
		const range = data.devicePercentageRange || this.state.range;
		const min = _.get(range, 'min', 0);
		const max = _.get(range, 'max', 100);
		return (
			<div style={styles.main}>
				<div style={styles.title}>
					{data.ruleDetailId ? data.ruleDetailName : '分润比例'}
					<div style={styles.right}>
						<Button onClick={cancel}>{data.ruleDetailId ? '删除' : '取消'}</Button>
						<Button type="primary" style={styles.save} onClick={this.save}>保存</Button>
					</div>
				</div>
				<div style={styles.content}>
					<Row gutter={16}>
						<Col span={8}><FormItem label="分润比例名称" hasFeedback >
							{getFieldDecorator('ruleDetailName', {
								initialValue: data.ruleDetailName,
								rules: [
									{
										required: true,
										message: '请输入分润比例名称',
									},
									{
										pattern: /^[\u4e00-\u9fa5a-zA-Z0-9]{2,18}$/,
										message: '请输入2-18个字符（只能包含中文，英文字母、数字）'
									},
									{
										validator: nameValidator,
										message: '该分润比例名称已存在'
									}
								],
							})(<Input onChange={(e) => { ruleDetailNameChange(index, e.target.value); }} placeholder="请输入分润比例名称" />)}
						</FormItem></Col>
						<Col span={8}><FormItem label={`分润比例(${min}~${max}%)`} hasFeedback >
							{getFieldDecorator('sharePercentage', {
								initialValue: data.sharePercentage,
								rules: [
									{
										required: true,
										message: '请输入分润比例'
									},
									{
										validator: this.rangeValidator,
										message: `分润比例需要在${min}到${max}之间，且最多2位小数`
									}
								],
							})(<InputNumber onChange={(value) => { sharePercentageChange(index, value); }} placeholder="请输入分润比例" addonAfter="%" style={{ width: '90%' }} />)}
						</FormItem></Col>
						<Col span={8}><FormItem label="适用设备" hasFeedback >
							{getFieldDecorator('shareType', {
								initialValue: data.shareType,
								rules: [
									{
										required: true,
										message: '请选择适用设备',
									}
								],
							})(<Select placeholder="请选择适用设备" onChange={shareType => setData(index, { shareType })} style={styles.select}>
								{(single && selectedSno.length ? types.filter(t => t.value === 'SINGLE') : types).map(t => <Option value={t.value} key={t.value}>{t.name}</Option>)}
							</Select>)}
						</FormItem></Col>
					</Row>
					{
						data.shareType === 'SINGLE' ? <Row gutter={16} style={styles.row}>
							<Col span={11}><FormItem label="全部设备列表" hasFeedback >
								<Table
									columns={columns}
									size="small"
									dataSource={devices}
									pagination={pagination}
									rowSelection={{
										onChange: this.onSelect,
										selectedRowKeys: allKeys
									}}
									rowKey="sno"
									rowClassName={this.getClassName}
								/>
							</FormItem></Col>
							<Col span={2} style={styles.col}>
								<Button icon="arrow-right" style={styles.but} onClick={this.moveIn}>移入</Button>
								<Button icon="arrow-left" style={styles.but} onClick={this.moveOut}>移出</Button>
								<Button style={styles.but} onClick={this.resetKeys}>还原</Button>
							</Col>
							<Col span={11}><FormItem label="已选设备列表" hasFeedback >
								<Table
									columns={selectColumns}
									size="small"
									dataSource={data.ruleDetailDeviceDtoList}
									pagination={getPagination()}
									rowSelection={{
										onChange: keys => this.setState({ selectedKeys: keys }),
										selectedRowKeys: selectedKeys
									}}
									rowKey="sno"
								/>
							</FormItem></Col>
						</Row> : null
					}
				</div>
			</div>
		);
	}
}

export default Form.create()(Rule);

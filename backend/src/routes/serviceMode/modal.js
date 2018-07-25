import React from 'react';
import PropTypes from 'prop-types';
import { Form, Input, Modal, Select, message } from 'antd';
import moment from 'moment';
import _ from 'lodash';
import ModeEdit from './modeEdit';
import ModeSelect from './modeSelect';
import { getProductData, query } from '../../services/serviceMode';
import { isSuccess } from '../../configs/error';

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
	}
};

const keys = {
	priceAndNumDtoList: '收费价格',
	productId: '产品',
	serviceMode: '收费名称',
	serviceType: '收费类型',
	serviceTypeId: '收费类型'
};

const validateFun = {
	modeName: text => {
		return /^[\u4e00-\u9fa5a-zA-Z0-9]{1,40}$/.test(text) ? null : '收费名称最多输入40个字符,且不能包含特殊字符';
	}
};

class MyModal extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			modeName: _.get(props, 'data.serviceMode', ''), // 收费名称
			productId: _.get(props, 'productList[0].id', 0), // 所属产品id
			serviceType: _.get(props, 'data.serviceType', ''), // 收费类型
			serviceTypeId: _.get(props, 'data.serviceTypeId', ''),
			unit: _.get(props, 'data.unit', ''), // 收费类型的单位
			productList: [],
			error: {}
		};
	}

	componentWillReceiveProps(nextProps) {
		let { data } = nextProps;
		const newState = {};
		if (data !== this.props.data) {
			data = data || {};
			newState.modeName = data.serviceMode;
			newState.serviceType = data.serviceType;
			newState.serviceTypeId = data.serviceTypeId;
			newState.unitPrice = data.unitPrice;
			newState.unit = data.unit;
			newState.productId = data.productId;
			newState.error = {};
			this.mode ? this.mode.setRules(data.priceAndNumDtoList) : null;
		}
		this.setState(newState);
	}

	async componentDidUpdate() {
		if (!!this.props.data && !this.getProduct) {
			this.getProduct = true;
			const res = await getProductData();
			if (isSuccess(res)) {
				const newState = { productList: res.data };
				if (!this.state.productId) newState.productId = _.get(newState, 'productList[0].id', 0);
				this.setState(newState);
			}
		}
	}

	onModeReady = d => {
		this.mode = d;
		this.mode ? this.mode.setRules(_.get(this.props, 'data.priceAndNumDtoList', [])) : null;
	}

	onOk = async () => {
		const { onOk, data } = this.props;
		const { modeName, productId, unit, serviceType, serviceTypeId, unitPrice, error } = this.state;
		const rules = this.mode ? this.mode.getRules() : null;
		const d = {
			priceAndNumDtoList: rules, // 收费价格
			productId,
			serviceMode: modeName,
			serviceType,
			unit,
			serviceTypeId
		};
		data.id ? d.id = data.id : null;
		const newError = {};
		for (const k in d) {
			if (k !== 'unit' && !d[k]) newError[k] = `${keys[k]}为必填项`;
    }
    // newError.serviceMode = validateFun.modeName(d.serviceMode);

		if (Object.keys(newError).some(k => newError[k])) {
			this.setState({ error: newError });
			return;
		}
		if (!d.priceAndNumDtoList || !d.priceAndNumDtoList.length) {
			message.warning('至少需要一个收费价格');
			return;
    }

    // 收费价格设置项校验
    if (this.state.error && this.state.error.priceAndUnitList) {
      message.warning(this.state.error.priceAndUnitList);
      return;
    }

    // 基础单价输入检验
    if (this.state.error && this.state.error.unitPrice) {
      message.warning(this.state.error.unitPrice);
      return;
    }

		const res = await query({ query: { modeName } });
		if (isSuccess(res)) {
			const list = res.data.records;
			if (list.find(l => l.serviceMode === modeName && l.id !== data.id)) {
				message.error('收费名称已存在');
				return;
			}
		}
    unitPrice ? d.unitPrice = unitPrice : '';

		onOk(d);
	}

	nameChange = e => {
		const { error } = this.state;
		const state = { modeName: e.target.value, error: { ...error } };
		state.error.serviceMode = validateFun.modeName(state.modeName);
		this.setState(state);
	}

	unitPrice = e => {
		const { error } = this.state;
		const priceError = !/^[0-9]+([.]\d{1,2})?$/.test(e.target.value) ? '请输入合法的数字,最多两位小数' : null;
		this.setState({ error: { ...error, unitPrice: priceError }, unitPrice: e.target.value });
	}

	productChange = id => {
		const { error } = this.state;
		this.setState({
			productId: id,
			serviceType: '',
			serviceTypeId: '',
			unit: '',
			error: { ...error, productId: id ? null : '所属产品为必选项' }
		});
	}

	render() {
		const { productId, unit, modeName, serviceTypeId, productList, unitPrice, error } = this.state;
		const { data, handleCancel } = this.props;
		const isDetail = data && !!data.id;
		const product = productList.find(p => p.productId === productId);
		return (
			<Modal
				title={data && data.id ? '收费模式详情' : '添加收费模式'}
				visible={!!data}
				onOk={this.onOk}
				onCancel={handleCancel}
			>
				<Form layout="horizontal">
					<FormItem label="收费名称" hasFeedback {...formItemLayout} help={error.serviceMode} validateStatus={error.serviceMode ? 'error' : null} required>
						<Input value={modeName} onChange={this.nameChange} placeholder="请输入收费名称" />
					</FormItem>
					{
						!isDetail ?
							<FormItem label="所属产品" hasFeedback {...formItemLayout} help={error.productId} validateStatus={error.productId ? 'error' : null} required>
								<Select onChange={this.productChange} value={productId}>
									<Option value={0}>所属产品</Option>
									{productList.map(k => <Option value={k.productId}>{k.productName}</Option>)}
								</Select>
							</FormItem>
							: null
					}
					<FormItem label="收费类型" hasFeedback {...formItemLayout} help={error.serviceTypeId} validateStatus={error.serviceTypeId ? 'error' : null} required>
						<ModeSelect
							onChange={e => this.setState({ ...e, error: { ...error, serviceTypeId: null } })}
							serviceTypes={product ? product.serviceTypes : []}
							value={serviceTypeId}
						/>
					</FormItem>
					{
						serviceTypeId ?
							<FormItem label="收费价格" hasFeedback {...formItemLayout} help={error.priceAndUnitList} validateStatus={error.priceAndUnitList ? 'error' : null} required>
								<ModeEdit unit={unit} ref={this.onModeReady} defaultValue={data ? data.priceAndUnitList : []} statusChange={e => this.setState({ error: { ...error, priceAndUnitList: e } })} />
							</FormItem> : null
					}
					{
						serviceTypeId ?
							<FormItem label="基础单价" hasFeedback help={error.unitPrice} validateStatus={error.unitPrice ? 'error' : null} {...formItemLayout}>
								<Input value={unitPrice} onChange={this.unitPrice} placeholder="请输入基础单价" style={{ width: '80%' }} /> 元/{unit}
							</FormItem> : null
					}
					{
						isDetail ? [
							<FormItem label="所属产品" hasFeedback {...formItemLayout}>
								{data.product}
							</FormItem>,
							<FormItem label="设备数量" hasFeedback {...formItemLayout}>
								{data.deviceCount}
							</FormItem>,
							<FormItem label="修改时间" hasFeedback {...formItemLayout}>
								{moment(data.uTime).format('YYYY-MM-DD HH:mm:ss')}
							</FormItem>,
							<FormItem label="创建时间" hasFeedback {...formItemLayout}>
								{moment(data.cTime).format('YYYY-MM-DD HH:mm:ss')}
							</FormItem>
						] : null
					}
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

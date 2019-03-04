/**
 * 行政区联机选择组件
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Cascader, message } from 'antd';
import _ from 'lodash';
import { queryStreetArea } from '../services/base';
import { isSuccess } from '../configs/error';
import shouldComponentUpdate from './decorator/shouldComponentUpdate';

let options = [];
const areaChildrenMap = {};
let functions = [];
export const municipality = ['北京市', '上海市', '天津市', '重庆市'];

async function getData(value) {
	let target = null;
	let val = [];
	let code = 0;
	if (value && value.length) {
		val = value.concat();
		target = val.pop();
		code = target.code;
	}
	const isLeaf = !!target && (municipality.includes(target.label) || value.length > 2);
	const tem = val.length ? val.pop().value : 0;
	await getDataByCode(code, isLeaf, areaChildrenMap[tem], target);
}

// 订阅数据更改
function subscribe(callback) {
	functions.push(callback);
}

// 取消订阅
function unsubscribe(callback) {
	functions = functions.filter(fun => fun !== callback);
}

async function getCodes(labels, list) {
	const label = labels.shift();
	const target = list.find(l => l.label === label);
	if (!target) return [];
	const code = target.code;
	let arr = [code];
	if (!labels.length) return arr;
	if (!areaChildrenMap[code]) {
		await getDataByCode(code, true, list);
	}
	arr = arr.concat(await getCodes(labels, areaChildrenMap[code]));
	return arr;
}

async function getDataByCode(code, isLeaf, list, target) {
	areaChildrenMap[code] = [];
	const res = await queryStreetArea(code);
	target ? target.loading = false : null;
	if (isSuccess(res)) {
		res.data.forEach(d => {
			d.value = d.code;
			d.label = d.name;
			d.isLeaf = isLeaf;
		});
		areaChildrenMap[code] = res.data;
		if (!code) { // 第一层
			options = res.data;
		} else {
			list.forEach(d => d.code === code ? d.children = res.data : null);
		}
		functions.forEach(fun => fun());
	} else {
		areaChildrenMap[code] = null;
		message.error(res.message);
	}
}

getData();// 获取第一层

@shouldComponentUpdate
class AreaSelect extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			value: [],
			labels: [],
			options,
			streetDefaultValue: null, //充电站详情所属行政区默认地址
		};
	}

	componentWillMount() {
		subscribe(this.update);
	}

	componentWillReceiveProps(nextProps) {
		if (nextProps.value && !_.isEqual(nextProps.value, this.state.labels)) {
			this.setValue(nextProps.value);
		}
	}

	componentWillUnmount() {
		unsubscribe(this.update);
	}

	onPopupVisibleChange = (value) => {
		if (value) {
			const { streetDefaultValue, options, labels } = this.state
			streetDefaultValue && streetDefaultValue.forEach(item => {
				labels.forEach(Citem => {
					if (item === Citem) {
						const idx = options.findIndex(_ => _.name === labels[0])
						idx !== -1 && delete options[idx].children
						this.setState({ options, streetDefaultValue: null })
						return
					}
				})

			})
		}
	}

	onChange = (value, selectedOptions) => {
		const { onChange } = this.props;
		let labels = selectedOptions.map(o => o.label);
		value = value.concat(new Array(4 - value.length).fill(''));
		labels = labels.concat(new Array(4 - labels.length).fill(''));
		this.setState({ value, labels }, ()=> {
		});
		onChange ? onChange(labels) : null;
	}

	async setValue(value, key, callback) {
		if (key === "street") {
			this.setState({ streetDefaultValue: value })
		}
		if (!value.length) {
			this.setState({ value: [], labels: [] }, callback);
			return;
		}
		if (value.length < 3) value = value.slice(0, 2);
		if (key === 'code') this.setState({ value }, callback);
		// else if(key === "street") {
		// 	this.setState({ labels: value, value: value });
		// }
		else {
			this.setState({ labels: value });
			const val = await getCodes(value.concat(), options);
			this.setState({ value: val }, callback);
		}
	}

	getValue(key) {
		if (key === 'code') return this.state.value.concat();
		else return this.state.labels.concat();
	}

	update = () => {
		this.setState({ options: options.concat() });
	}

	loadData = async (selectedOptions) => {
		const targetOption = selectedOptions[selectedOptions.length - 1];
		targetOption.loading = true;
		await getData(selectedOptions);
	}

	render() {
		const { ...props } = this.props;
		return (
			<Cascader
				{...props}
				options={this.state.options}
				onChange={this.onChange}
				loadData={this.loadData}
				value={this.state.value}
				onPopupVisibleChange={this.onPopupVisibleChange}
				changeOnSelect
			/>
		);
	}
}

AreaSelect.propTypes = {

};

export default AreaSelect;

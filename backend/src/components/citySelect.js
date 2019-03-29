/**
 * 选择到市区  选择组件
 */
import React, { Component } from 'react';
import { Cascader } from 'antd';
import _ from 'lodash';
import { queryArea } from '../services/base';
import { isSuccess } from '../configs/error';
import shouldComponentUpdate from './decorator/shouldComponentUpdate';

let options = [];
let functions = [];

function addLable(arr, isLeaf) {
	return arr.concat().map(v => ({ ...v, value: v.code, label: v.name, isLeaf }));
}

async function getData(target) {
	if (!target) {
		const country = await queryArea(0);
		if (isSuccess(country)) {
			const ls = addLable(country.data || [], false);
			options = ls;
			functions.forEach(fun => fun());
			return ls;
		}
	}
	const province = await queryArea(target ? target.code : "");
	if (isSuccess(province)) {
		const ls = addLable(province.data || [], true);
		target.children = ls;
		target.loading = false;
		functions.forEach(fun => fun());
		return ls;
	}
}

// 订阅数据更改
function subscribe(callback) {
	functions.push(callback);
}

// 取消订阅
function unsubscribe(callback) {
	functions = functions.filter(fun => fun !== callback);
}

getData();// 获取第一层

@shouldComponentUpdate
class CitySelect extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			value: [],
			labels: [],
			options,
		};
	}

	componentWillMount() {
		subscribe(this.update);
	}

	componentWillReceiveProps(nextProps) {
		if (nextProps.value && !_.isEqual(nextProps.value, this.state.value)) {
			this.setValue(nextProps.value);
        }
		// if (!nextProps.value) {
		// 	this.setState({
		// 		value: [],
		// 		labels: [],
		// 	})
		// }
	}

	componentWillUnmount() {
		unsubscribe(this.update);
	}

	onChange = (value, selectedOptions) => {
		const { onChange } = this.props;
		let labels = selectedOptions.map(o => o.label);
		value = value.concat(new Array(2 - value.length).fill(''));
		labels = labels.concat(new Array(2 - labels.length).fill(''));
		this.setState({ value, labels });
		onChange ? onChange(labels) : null;
	}

	async setValue(value, callback) {
		if (!value.length) {
			this.setState({ value: [], labels: [] }, callback);
			return;
        }
		if (value.length < 2) value = value.slice(0, 1);
		const labels = [];
		const codes = [];
		const country = options.find(v => v.label === value[0]);
		labels.push(country ? country.label : '');
		codes.push(country ? country.value : '');
        const ls = await getData(country);
		const city = ls.find(v => v.label === value[1]);
		labels.push(city ? city.label : '');
		codes.push(city ? city.value : '');
		this.setState({ value: codes, labels }, callback);
	}

	getValue(key) {
		if (key === 'name') return this.state.labels.concat();
		else return this.state.value.concat();
	}

	update = () => {
		this.setState({ options: options.concat() });
	}

	loadData = async (selectedOptions) => {
		const targetOption = selectedOptions[selectedOptions.length - 1];
		targetOption.loading = true;
		await getData(targetOption);
	}

	render() {
        const { ...props } = this.props;
		return (
			<Cascader
				style={{ width: '100%' }}
				{...props}
				options={this.state.options}
				onChange={this.onChange}
				loadData={this.loadData}
				value={this.state.value}
				changeOnSelect
			/>
		);
	}
}

export default CitySelect;

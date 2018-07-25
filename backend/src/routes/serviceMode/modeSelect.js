/**
 * 收费类型选择，接受产品id，组件自己获取收费类型
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Select } from 'antd';
import { getProductData } from '../../services/serviceMode';
import { isSuccess } from '../../configs/error';

const Option = Select.Option;

class ModeSelect extends Component {

	constructor(props, context) {
		super(props, context);
		this.state = {
			list: []
		};
		// this.getData(this.props);
	}

	onChange = id => {
		// const { list } = this.state;
		const { onChange, serviceTypes } = this.props;
		const tem = serviceTypes.find(l => l.serviceTypeId === id);
		const { serviceTypeName, serviceTypeId, unit } = tem;
		onChange({ serviceType: serviceTypeName, serviceTypeId, unit });
	}

	render() {
		const { value, serviceTypes } = this.props;
		return (
			<Select onChange={this.onChange} value={value}>
				{serviceTypes.map(l => <Option value={l.serviceTypeId}>{l.serviceTypeName}</Option>)}
			</Select>
		);
	}
}

ModeSelect.propTypes = {
	value: PropTypes.string,
	onChange: PropTypes.func,
};

export default ModeSelect;

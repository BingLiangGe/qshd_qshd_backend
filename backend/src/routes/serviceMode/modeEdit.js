/**
 * 收费价格组件
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Input, Row, Col, Button, Icon, message } from 'antd';
import _ from 'lodash';

const styles = {
	input: {
		display: 'inline-block',
		width: '6em'
	},
	icon: {
		marginRight: '.5em'
	},
	label: {
		margin: '0 5px'
	},
	li: {
		marginBottom: '5px'
	},
	but: {
		position: 'absolute',
		right: 0,
		top: '2px'
	}
};

class ModeEdit extends Component {
	constructor(props, context) {
		super(props, context);

		this.defaultState = {
			rules: [
				{ price: 0, num: 0 },
			]
		};

		this.state = { ...this.defaultState };
		if (props.defaultValue && props.defaultValue.length) {
			this.state.rules = props.defaultValue;
		}
	}

	componentWillReceiveProps(nextProps) {
		if (!nextProps.unit) this.setState(this.defaultState);
	}

	getRules() {
		return this.state.rules.map(r => {
			const price = parseFloat(r.price);
			const num = parseFloat(r.num);
			return { price, num, id: r.id };
		});
	}

	setRules(rules) {
		this.setState({ rules: _.cloneDeep(rules) });
	}

	add = () => {
		this.setState({
			rules: this.state.rules.concat({ price: 0, num: 0 })
		});
	}

	remove(index) {
		const { rules } = this.state;
		if (rules.length < 2) {
			message.warning('至少需要一个收费价格');
			return;
		}
		this.setState({
			rules: rules.filter((r, i) => i !== index)
		});
	}

	ruleChange(e, index) {
		const { name, value } = e.target;
		// const val = parseFloat(value);
		// if (isNaN(val)) {
		// 	message.error('请输入合法的数字');
		// 	return;
		// }
		const rules = this.state.rules.map((r, i) => i === index ? { ...r, [name]: value } : r);
		this.setState({ rules }, this.validate);
	}

	validate() {
		const { statusChange } = this.props;
		const { rules } = this.state;
		let status = null;
		statusChange(rules.find(r => {
			const { num, price } = r;
			status = !/^[0-9]+([.]\d{1,2})?$/.test(price) ? '请输入合法的数字,最多两位小数' : null;
			if (!status) {
				status = !/^[0-9]+$/.test(num) ? '单位只能是整数' : null;
			}
			return status;
		}) ? status : null);
	}

	renderRule() {
		const { unit } = this.props;
		return this.state.rules.map((r, i) => (
			<li style={styles.li}>
				<Icon
					type="minus-circle-o"
					className="cursor"
					onClick={() => this.remove(i)}
					style={styles.icon}
				/>
				<Input
					name="price"
					value={r.price}
					placeholder="请输入价格"
					style={styles.input}
					onChange={e => this.ruleChange(e, i)}
				/>
				<label style={styles.label}>元</label>
				<Input
					name="num"
					value={r.num}
					placeholder="请输入单位"
					style={styles.input}
					onChange={e => this.ruleChange(e, i)}
				/>
				<span style={styles.label}>{unit}</span>
			</li>
		));
	}

	render() {
		const { style, unit } = this.props;
		return (
			<div style={style}>
				{
					!unit ? '免费' : [<ul key="ul">{this.renderRule()}</ul>, <Button key="but" onClick={this.add} style={styles.but} icon="plus" className="opt-but">添加</Button>]
				}
			</div>
		);
	}
}

ModeEdit.propTypes = {

};

export default ModeEdit;

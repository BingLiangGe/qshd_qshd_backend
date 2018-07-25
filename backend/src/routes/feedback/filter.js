import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Button, Input, Modal, Select, DatePicker, Radio } from 'antd';
import { defaultData, api } from '../../services/feedback';
import moment from 'moment';
import DateRange, { dayToMoment } from '../../components/dateRange';
import { isReleaseVersion } from '../../components/permissionControl';
import { connect } from 'dva';

const RadioButton = Radio.Button;
const RadioGroup = Radio.Group;

const styles = {
	main: {
		margin: '1em 0'
	},
	bv: {
		float: 'right'
	},
	select: {
		width: '10em'
	},
	rp: {
		display: 'inline-block',
		width: '200px',
		borderLeft: '1px solid #ccc',
		paddingLeft: '10px'
	},
	input: {
		width: '10em',
		margin: '0 1em'
	},
	dr: {
		display: 'inline-block',
		paddingLeft: '1em',
		borderLeft: '1px solid #ccc'
	},
	but: {
		marginRight: '1em'
	},
	s: {
		float: 'right'
	},
	rd: {
		marginTop: '2em'
	},
	head: {
		display: 'inline-block',
		fontSize: '2em',
		paddingLeft: '15px',
		marginRight: '70px'
	},
	tab: {
		display: 'inline-block'
	}
};

const options = [
	{ name: '用户呢称', value: 'nickName' },
	{ name: '内容', value: 'content' }
];

@connect(({ app }) => ({ user: app.user }))
class Filter extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			key: 'nickName',
			keyWord: '',
			origin: props.defaultOrigin,
			dateRange: []
		};
	}

	dateChange = dateRange => {
		this.setState({ dateRange });
	}

	change = e => {
		this.setState({ keyWord: e.target.value });
	}

	keyChange = key => {
		this.setState({ key, keyWord: '' });
	}

	search = () => {
		// 收集参数，调用上层
		const { keyWord, key, dateRange, origin } = this.state;
		this.props.query({
			...defaultData.query,
			[key]: keyWord,
			begin: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
			end: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
			origin
		});
	}

	reset = () => {
		// 清理参数，调用上层
		this.setState({
			key: 'nickName',
			keyWord: '',
			dateRange: []
		}, this.search);
	}
	changeRadio = e => {
		const { value } = e.target;
		this.props.typeChange(value);
		this.setState({ origin: value }, this.search);
		window.location.hash = `#${value}`;
	}

	render() {
		const { key, keyWord, dateRange } = this.state;
		const { user: { permissions = [] } } = this.props;
		const isRelease = isReleaseVersion(permissions, api.queryUser);
		console.log('isRelease', isRelease);
		return (
			<div style={styles.main}>
				<div>
					<Select style={styles.select} value={key} onChange={this.keyChange}>
						{options.map(o => <Option value={o.value}>{o.name}</Option>)}
					</Select>
					<Input placeholder="输入关键字" style={styles.input} value={keyWord} onChange={this.change} />
					<DateRange
						defaultRange={[7, 30, 0]}
						value={dateRange}
						style={styles.dr}
						onChange={this.dateChange}
					/>
					<div style={styles.s}>
						<Button
							type="primary"
							style={styles.but}
							onClick={this.search}
							icon="search"
							className="search"
						>搜索</Button>
						<Button onClick={this.reset} icon="sync">重置</Button>
					</div>
				</div>
				<div style={styles.rd}>
					<h3 style={styles.head}>反馈列表</h3>
					<div style={styles.tab}>
						<RadioGroup value={this.state.origin} onChange={this.changeRadio}>
							<RadioButton value={1}>移动用户端</RadioButton>
							{isRelease && [
								<RadioButton value={2}>移动管理端</RadioButton>,
								<RadioButton value={0}>业务系统</RadioButton>
							]}
						</RadioGroup>
					</div>
				</div>
			</div>
		);
	}
}

Filter.propTypes = {

};

export default Filter;

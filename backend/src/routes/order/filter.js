/**
 * 按原型只有一个新建按钮
 */
import React, { Component } from 'react';
import { Button, Input, Select, Radio } from 'antd';
import DateRange, { dayToMoment } from '../../components/dateRange';
import Pc, { isReleaseVersion, isBoliweiVersion } from '../../components/permissionControl';
import { api as apiPaths } from '../../services/order';
import Export from '../../components/export';
import { columns } from './table';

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
	}
};

export const options = [
	{ name: '订单号', value: 'orderNo' },
	{ name: '用户昵称', value: 'userName' },
	{ name: '设备MAC', value: 'deviceMac' },
	{ name: '投放点', value: 'deviceLaunchArea' }
];
export const blwOptions = [
	{ name: '订单号', value: 'orderNo' },
	{ name: '电池条码', value: 'barCode' },
	{ name: '用户呢称', value: 'userName' },
	{ name: '租借地点', value: 'leaseLocation' }
];

let sels = [
	{ name: '全部', value: '' },
	{ name: '租赁中', value: '4' },
	{ name: '已完成', value: '5' },
	{ name: '退款中', value: '6' },
	{ name: '已退款', value: '7' }
];
class Filter extends Component {
	constructor(props, context) {
		super(props, context);
		this.isBoliwei = isBoliweiVersion(props.permissions, apiPaths.query);
		this.state = {
			key: 'orderNo',
			keyWord: '',
			status: '',
			dateRange: dayToMoment(1),
		};
	}

	getQueryData(reload) {
		const { keyWord, key, dateRange, status } = this.state;
		return {
			[key]: keyWord,
			status,
			random: reload === 1 ? Math.random() : undefined,
			beginTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
			endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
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

	changeRadio = e => {
		this.setState({ status: e.target.value }, this.search);
	}

	search = (reload) => {
		// 收集参数，调用上层
		this.props.query({
			...this.getQueryData(reload)
		});
	}


	reset = () => {
		// 清理参数，调用上层
		this.setState({
			key: 'orderNo',
			keyWord: '',
			status: '',
			dateRange: dayToMoment(1)
		}, this.search);
	}

	render() {
		const { key, keyWord, dateRange } = this.state;
		const { importKeyWord, exportTitle } = this.props;
		let os = options;
		if (this.isBoliwei) os = blwOptions;
		if (this.isBoliwei) sels = sels.filter(v => v.value !== '6');
		return (
			<div style={styles.main}>
				<div>
					<Select style={styles.select} value={key} onChange={this.keyChange}>
						{os.map(o => <Option value={o.value}>{o.name}</Option>)}
					</Select>
					<Input placeholder="输入关键字" style={styles.input} value={keyWord} onChange={this.change} />
					<DateRange
						defaultRange={[1, 7, 30, 0]}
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
				{importKeyWord ? null : (
					<div style={styles.rd}>
						<RadioGroup value={this.state.status} onChange={this.changeRadio}>
							{sels.map(v => <RadioButton value={v.value} >{v.name}</RadioButton>)}
						</RadioGroup>
						<div style={styles.s}>
							<Export
								columns={columns}
								title={exportTitle}
								queryData={this.getQueryData()}
							// ids={123}
							/>
						</div>
					</div>
				)}
			</div>
		);
	}
}

Filter.propTypes = {

};

export default Filter;

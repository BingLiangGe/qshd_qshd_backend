import React, { Component } from 'react';
import { Button, Input, Select, message } from 'antd';
import Export from '../../components/export';
import ImportPage from './importModal';
import { columns } from './table';

const styles = {
	main: {
		margin: '1em 0',
		marginBottom: '3.7em'
	},
	select: {
		width: '10em'
	},
	input: {
		width: '16em',
		margin: '0 1em'
	},
	dr: {
		display: 'inline-block',
		paddingLeft: '1em',
		paddingRight: '1em',
	},
	but: {
		marginRight: '1em'
	},
	s: {
		float: 'right'
	},
	rd: {
		float: 'right',
		paddingTop: '10px',
		paddingRight: '1em'
	},
	searchBox: {
		padding: '10px',
		borderRadius: '6px'
	}
};

export const options = [
	{ name: '电池条码', value: 'barCode' },
	{ name: '电池Mac', value: 'mac' },
	{ name: '当前位置', value: 'location' },
];

export const workStatus = [
	{ name: '设备状态', value: '' },
	{ name: '正常', value: 8 },
	{ name: '故障', value: 6 },
	{ name: '告警', value: 9 },
];

class Filter extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			key: 'barCode',
			workStatusKey: '',
			keyWord: ''
		};
	}

	getQueryData(reload) {
		const { key, keyWord, workStatusKey } = this.state;
		return {
			keyword: keyWord,
			search: key,
			status: workStatusKey,
			random: reload === 1 ? Math.random() : undefined,
		};
	}

	change = e => {
		this.setState({ keyWord: e.target.value });
	}

	keyChange = key => {
		this.setState({ key, keyWord: '' });
	}

	workStatusKeyChange = key => {
		this.setState({ workStatusKey: key });
	}

	search = (reload) => {
		// 收集参数，调用上层
		const data = this.getQueryData(reload);
		const { keyword, search } = data;
		if (search === 'location' && keyword) {
			const arr = keyword.split(',');
			if (arr.length && arr.length !== 2) {
				message.warning('经纬度格式不正确');
				return;
			}
		}
		this.props.query(data);
	}

	reset = () => {
		// 清理参数，调用上层
		this.setState({
			key: 'barCode',
			keyWord: '',
			workStatusKey: '',
		}, this.search);
	}

	onCancel = (e) => {
		this.setState({ importVisible: false });
		if (e) this.search();
	}

	render() {
		const { key, workStatusKey, keyWord, importVisible } = this.state;
		const { keys, exportTitle, batteryList: { tableDisplay } } = this.props;
		return (
			<div style={styles.main}>
				<div style={styles.searchBox}>
					<Select style={styles.select} value={key} onChange={this.keyChange}>
						{options.map(o => <Option value={o.value}>{o.name}</Option>)}
					</Select>
					<Input placeholder={key === 'location' ? '输入经纬度：latitude,longitude' : '输入关键字'} style={styles.input} value={keyWord} onChange={this.change} />

					<div style={styles.dr}>
						<Select style={styles.select} value={workStatusKey} onChange={this.workStatusKeyChange}>
							{workStatus.map(o => <Option value={o.value}>{o.name}</Option>)}
						</Select>
					</div>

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
					<Button icon="upload" className="opt-but" style={styles.but} onClick={() => this.setState({ importVisible: true })}>导入</Button>
					<Export
						columns={columns}
						title={exportTitle}
						queryData={this.getQueryData()}
						tableDisplay={tableDisplay}
						ids={keys}
					/>
				</div>
				<ImportPage visible={importVisible} onCancel={this.onCancel} />
			</div>
		);
	}
}

export default Filter;


import React, { Component } from 'react';
import { Button, Input, Modal, Select, message } from 'antd';
import DateRange from '../../components/dateRange';
import Export from '../../components/export';
import Pc, { isReleaseVersion } from '../../components/permissionControl';
import { api } from '../../services/wxList';
import { api as apiPath } from '../../services/feedback';
import { columns } from './table';
import { connect } from 'dva';

export const styles = {
	main: {
		margin: '1em 0'
	},
	bv: {
		float: 'right',
		paddingTop: '20px'
	},
	select: {
		width: '10em',
		paddingLeft: '1em',
		borderLeft: '1px solid #ccc',
		marginRight: '10px'
	},
	rp: {
		display: 'inline-block',
		width: '200px',
		borderLeft: '1px solid #ccc',
		paddingLeft: '10px',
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
	tie: {
		fontSize: '18px',
		paddingLeft: '15px',
		paddingBottom: '10px',
		paddingTop: '20px',
		display: 'inline-block'
	}
};

export const options1 = [
	{ name: '性别', value: '' },
	{ name: '男', value: 1 },
	{ name: '女', value: 2 }
];
export const options2 = [
	{ name: '是否绑定手机', value: '' },
	{ name: '是', value: 1 },
	{ name: '否', value: 0 }
];

@connect(({ app, wxList }) => ({ user: app.user, tableDisplay: wxList.tableDisplay }))
class Filter extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			key1: '',
			key2: '',
			keyWord: '',
			dateRange: []
		};
	}

	getQueryData() {
		const { keyWord, key1, key2, dateRange } = this.state;
		const { user: { permissions } } = this.props;
		const isRelease = isReleaseVersion(permissions, apiPath.queryUser);
		return {
			[isRelease ? 'nickname' : 'mobile']: keyWord,
			gender: key1,
			hasMobile: key2,
			startTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
			endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
			status: 1
		};
	}

	delete = () => {
		const { keys } = this.props;
		this.setState({ modalVisible: false });
		this.props.delete(keys);
	}

	openModal = () => {
		const { keys } = this.props;
		if (keys && keys.length) this.setState({ modalVisible: true });
		else message.warning('请选择要移入黑名单的用户');
	}

	dateChange = dateRange => {
		this.setState({ dateRange });
	}

	change = e => {
		this.setState({ keyWord: e.target.value });
	}
	keyChange1 = key => {
		this.setState({ key1: key });
	}
	keyChange2 = key => {
		this.setState({ key2: key });
	}

	search = () => {
		// 收集参数，调用上层
		this.props.query(this.getQueryData());
	}


	reset = () => {
		const { keyWord, key1, key2, dateRange } = this.state;
		// 清理参数，调用上层
		this.setState({
			key1: '',
			key2: '',
			keyWord: '',
			dateRange: ['', '']
		});
		this.props.query({
			nickname: '',
			gender: '',
			hasMobile: '',
			begin: '',
			end: '',
		});
	}

	render() {
		const { key1, key2, keyWord, dateRange, modalVisible } = this.state;
		const { keys, exportTitle, tableDisplay, user: { permissions } } = this.props;
		const isRelease = isReleaseVersion(permissions, apiPath.queryUser);
		return (
			<div style={styles.main}>
				<div>
					<Input
						placeholder={isRelease ? '输入关键字' : '请输入用户账号'}
						style={styles.input}
						value={keyWord}
						onChange={this.change}
					/>
					{isRelease &&
						[<Select style={styles.select} value={key1} onChange={this.keyChange1}>
							{options1.map(o => <Option value={o.value}>{o.name}</Option>)}
						</Select>,
						<Select style={styles.select} value={key2} onChange={this.keyChange2}>
							{options2.map(o => <Option value={o.value}>{o.name}</Option>)}
						</Select>,
						<DateRange
							defaultRange={[7, 30, 0]}
							defaultValue={dateRange}
							style={styles.dr}
							onChange={this.dateChange}
						/>]
					}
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
				<div>
					<h3 style={styles.tie}>用户列表</h3>
					<div style={styles.bv}>
						<Export
							tableDisplay={tableDisplay}
							columns={columns}
							title={exportTitle}
							queryData={this.getQueryData()}
							ids={keys}
						/>
						<Pc url={api.movein}>
							<Button onClick={this.openModal} icon="close" className="opt-but">移入黑名单</Button>
						</Pc>
					</div>
				</div>
				<Modal
					title="移入黑名单"
					visible={modalVisible}
					onOk={this.delete}
					onCancel={() => this.setState({ modalVisible: false })}
				>
					确定要将选中的用户移入黑名单？
				</Modal>
			</div>
		);
	}
}

Filter.propTypes = {

};

export default Filter;

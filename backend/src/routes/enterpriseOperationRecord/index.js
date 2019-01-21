/**
 * 消息列表
 */
import React from 'react';
import { message } from 'antd';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { defaultData } from '../../services/enterpriseOperationRecord';
import axios from 'axios'
import { config } from '../../configs';
const { appKey } = config;
import { getVersion } from '../../utils/request';
let APIV1 = '';
if (process.env.NODE_ENV !== 'production') {
	APIV1 = '/api/v1';
}


@shouldComponentUpdate
class EnterpriseOperationRecord extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
			queryData: { status: 1 },

			moneytotal: 0,
			balance: 0,
			moneyfrozen: 0,
		};
	}
	componentDidMount() {
		this.getDatass()
	}

	componentDidUpdate(prevProps, prevState) {
		if (prevState.queryData !== this.state.queryData) {
			this.query();
		}
	}

	getDatass() {
		axios.post(APIV1 + '/company/company/detail', {
			appKey,
			data: {
			},
			version: getVersion(APIV1 + '/device/cabinet/agentCabinetList')
		}).then((res) => {
			if (res.data.code == 200) {
				this.setState({
					moneytotal: res.data.data.userDepositcount + "/" + res.data.data.depositUserNum,
					balance: res.data.data.balance,
					moneyfrozen: res.data.data.moneyfrozen,
				})
			} else {
				message.error(res.data.message)
			}
		})
	}


	query() {
		// 请求数据
		const { dispatch } = this.props;
		const { queryData } = this.state;
		let data = {};
		data = { ...defaultData.query };
		data.query = queryData;
		dispatch({
			type: 'enterpriseOperationRecord/query',
			payload: data
		});
	}

	queryChange = queryData => {
		this.setState({
			queryData
		});
	}
	select = keys => {
		this.setState({
			keys
		});
	}
	delete = keys => {
		const { dispatch } = this.props;
		dispatch({
			type: 'enterpriseOperationRecord/moveIn',
			payload: {
				userIds: keys
			}
		});
	}

	render() {
		const { queryData } = this.state;
		const { enterpriseOperationRecord: { tableDisplay, payTypeIds }, loading, dispatch } = this.props;
		return (
			<div className="content-inner">
				<div><h3 style={{
					fontSize: '18px',
					paddingLeft: '15px',
					paddingBottom: '10px',
					paddingTop: '20px',
					display: 'inline-block'
				}}>
					账号信息</h3><div style={{ float: 'right', paddingTop: '20px' }}></div></div>
				<div style={{ textAlign: 'center', margin: "30px 0 60px" }}>
					<div style={{ fontSize: '28px', width: '33%', display: 'inline-block' }}>可用余额: <span>{this.state.balance}</span></div>
					<div style={{ fontSize: '28px', width: '33%', display: 'inline-block' }}>保证金: <span>{this.state.moneyfrozen}</span></div>
					<div style={{ fontSize: '28px', width: '33%', display: 'inline-block' }}>免押人数: <span>{this.state.moneytotal}</span></div>
				</div>
				<Filter
					payTypeIds={payTypeIds}
					dispatch={dispatch}
					query={this.queryChange}
					keys={this.state.keys}
					delete={this.delete}
					exportTitle="enterpriseExport"
					tableDisplay={tableDisplay}
				/>
				<Table
					select={this.select}
					query={queryData}
					loading={loading}
					exportTitle="enterpriseExport"
				/>
			</div>
		);
	}
}

export default connect(
	({ enterpriseOperationRecord, loading }) => ({ enterpriseOperationRecord, loading })
)(EnterpriseOperationRecord);

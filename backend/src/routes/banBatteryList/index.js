/**
 * 消息列表
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import Modal from './modal';
import { message } from "antd"

const styles = {
	table: {
	}
};

@shouldComponentUpdate
class DeviceGroup extends React.Component {
	constructor(props, context) {
		super(props, context);
		this.state = {
            visible: false,
			queryData: {  },
			ids: []
		};
	}

	// componentDidUpdate(prevProps, prevState) {
	// 	if (prevState.queryData !== this.state.queryData) {
	// 		this.query();
	// 	}
	// }

	// query() {
	// 	// 请求数据
	// 	const { dispatch } = this.props;
	// 	dispatch({
	// 		type: 'deviceGroup/query',
	// 		payload: {
	// 			...defaultData.query,
	// 			query: this.state.queryData
	// 		}
	// 	});
	// }
	queryChange = queryData => {
		this.setState({
			queryData
		});
	}
	select = (ids) => {
		this.setState({ ids });
    }
    deleteItem = data => {
        const { dispatch } = this.props
        new Promise((resolve, reject) => {
            dispatch({
                type: "banBatteryList/remove",
                payload: data,
                resolve
            })
        }).then(res => {
            message.success(`删除电池条码成功`)
            dispatch({
                type: "banBatteryList/query"
            })
        })
    }
    handleOk = data => {
        const { dispatch } = this.props
        new Promise((resolve, reject) => {
            dispatch({
                type: "banBatteryList/add",
                payload: data,
                resolve
            })
        }).then(res => {
            message.success(`添加电池条码成功`)
            dispatch({
				type: "banBatteryList/query",
				payload: this.props.pagination
            })
        })
	}
	paginationChange = data => {
		this.props.dispatch({
			type: "banBatteryList/query",
			payload: data
		})
	}

	render() {
        const { ids, queryData } = this.state;
        const { resultData, pagination } = this.props
		return (
			<div className="content-inner">
				<Filter
					add={() => this.setState({visible: true})}
					ids={ids}
				/>
				<Table
                    deleteItem={this.deleteItem}
					query={queryData}
                    select={this.select}
					data={resultData}
					pagination={pagination}
					paginationChange={this.paginationChange}
				/>
                <Modal
					visible={this.state.visible}
					onOk={this.handleOk}
					handleCancel={() => this.setState({visible: false})}
				/>
			</div>
		);
	}
}

export default connect(
	({ deviceGroup, loading, banBatteryList: {resultData, pagination} }) => ({ deviceGroup, loading, resultData, pagination })
)(DeviceGroup);

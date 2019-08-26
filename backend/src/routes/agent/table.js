/**
 * 运营商列表
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Table } from 'antd';
import { connect } from 'dva';
import { Link } from 'dva/router';
import moment from 'moment';
import { defaultData } from '../../services/operator';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { tableScrollWidth } from "@/configs/config"

export const columns = [
    {
        title: '序号',
        dataIndex: 'index',
        key: 'index',
        width: 70,
    },
    {
        title: '代理商名称',
        dataIndex: 'name',
        key: 'name'
    },
    {
        title: '所属行政区',
        key: 'area',
        dataIndex: 'area',
        render: (text, record) => {
            return (<font>{record.province}/{record.city ? record.city : ''}{record.area ? `/${record.area}` : ''}</font>);
        }
    },
    {
        title: '代理商等级',
        dataIndex: 'agentLevel',
        key: 'agentLevel',
    },
    {
        title: '上级代理商',
        dataIndex: 'parentAgent',
        key: 'parentAgent',
    },
    {
        title: '代理商状态',
        key: 'statusDesc',
        dataIndex: 'statusDesc',
        render: (text, record) => {
            if (text.status === 1) {
                return <font>待分配</font>;
            } else if (text.status === 2) {
                return <font>正常</font>;
            } else if (text.status === 3) {
                return <font>暂停运营</font>;
            }
        }
    },
    {
        title: '运营商数量',
        dataIndex: 'launchAreaCount',
        key: 'launchAreaCount',
    },
    {
        title: '投放设备数',
        dataIndex: 'deviceCount',
        key: 'deviceCount',
    },
    {
        title: '操作',
        key: 'opt',
        dataIndex: 'opt',
        render: (text, record) => <Link to={`/agentList/${record.id}`}>详情</Link>
    }
];

@onSetItemDecorator
class OperatorTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            selectedRowKeys: [],
            queryData: { ...defaultData.query.page },
            operator: {
                pagination: {
                    current: 1,
                    total: 0
                }
            }
        };
        this.columns = columns;
    }

    componentDidMount() {
        this.query();
    }


    componentWillReceiveProps(nextProps) {
        if (nextProps.operator) {
            this.setState({ operator: nextProps.operator });
        }
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevState.queryData !== this.state.queryData) {
            this.query();
        }
    }

    onShowSizeChange = (current, size) => {
        const { queryData } = this.state;
        this.setState({
            queryData: { ...queryData, current, size }
        });
    }

    query() {
        // 请求数据
        const { dispatch, query } = this.props;
        const { queryData } = this.state;
        queryData.query = query;
        dispatch({
            type: 'operator/querybase',
            payload: queryData
        });
    }

    pageChange = page => {
        const { queryData } = this.state;
        this.setState({
            queryData: { ...queryData, current: page }
        });
    }

    render() {
        // const { operator, selectedRowKeys } = this.state;
        const { agent, rowSelection, pagination } = this.props;
        // const rowSelection = {
        // 	selectedRowKeys,
        // 	onChange: (selectedRowKeys, selectedRows) => {
        // 		this.setState({ selectedRowKeys });
        // 		this.props.delete(selectedRowKeys);
        // 	},
        // };
        const newColumns = this.getColumns(this.props.columns)
        return (
            <div>
                <Table
                    rowSelection={rowSelection}
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={agent.list}
                    columns={newColumns}
                    pagination={pagination}
                    rowKey="id"
                />
            </div>
        );
    }
}

OperatorTable.propTypes = {

};

export default connect(
    ({ operator, agent, loading }) => ({ operator, agent, loading, tableDisplay: agent.tableDisplay })
)(OperatorTable);


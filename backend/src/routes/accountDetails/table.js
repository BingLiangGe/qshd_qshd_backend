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
        title: '企业名称',
        dataIndex: 'companyName',
        key: 'companyName'
    },
    {
        title: '企业地址',
        key: 'address',
        dataIndex: 'address'
    },
    {
        title: '联系人',
        dataIndex: 'companyUsername',
        key: 'companyUsername',
    },
    {
        title: '联系电话',
        dataIndex: 'companyMobile',
        key: 'companyMobile',
    },
    {
        title: '加入时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render(text, record) {
            return formatDateTime(text)
        }
    },
    {
        title: '操作',
        key: 'opt',
        dataIndex: 'opt',
        render: (text, record) => <Link to={`/accountDetails/${record.id}`}>详情</Link>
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
        const { accountDetails, rowSelection, pagination } = this.props;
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
                    dataSource={accountDetails.list}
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
    ({ operator, accountDetails, loading }) => ({ operator, accountDetails, loading })
)(OperatorTable);

function formatDateTime(inputTime) {
    var date = new Date(inputTime);
    var y = date.getFullYear();
    var m = date.getMonth() + 1;
    m = m < 10 ? ('0' + m) : m;
    var d = date.getDate();
    d = d < 10 ? ('0' + d) : d;
    var h = date.getHours();
    h = h < 10 ? ('0' + h) : h;
    var minute = date.getMinutes();
    var second = date.getSeconds();
    minute = minute < 10 ? ('0' + minute) : minute;
    second = second < 10 ? ('0' + second) : second;
    return y + '-' + m + '-' + d + ' ' + h + ':' + minute + ':' + second;
};

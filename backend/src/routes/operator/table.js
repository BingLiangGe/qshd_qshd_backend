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
        title: '运营商名称',
        dataIndex: 'name',
        key: 'name'
    },
    {
        title: '所属行政区',
        dataIndex: 'region',
        key: 'region'
    },
    {
        title: '运营商状态',
        dataIndex: 'statusDesc',
        key: 'statusDesc'
    },
    {
        title: '投放点数',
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
        render: (text, record) => <Link to={`/operatorList/${record.id}`}>详情</Link>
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
        const { operator, selectedRowKeys } = this.state;
        const rowSelection = {
            selectedRowKeys,
            onChange: (selectedRowKeys, selectedRows) => {
                this.setState({ selectedRowKeys });
                this.props.delete(selectedRowKeys);
            },
        };
        const newColumns = this.getColumns(this.columns)
        return (
            <div>
                <Table
                    rowSelection={rowSelection}
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={operator.list}
                    columns={newColumns}
                    pagination={getPagination({
                        current: operator.pagination.current ? operator.pagination.current : 1,
                        onChange: this.pageChange,
                        onShowSizeChange: this.onShowSizeChange,
                        total: operator.pagination.total ? operator.pagination.total : 0
                    })}
                    rowKey="id"
                />
            </div>
        );
    }
}

OperatorTable.propTypes = {

};

export default connect(
    ({ operator, loading }) => ({ operator, loading })
)(OperatorTable);


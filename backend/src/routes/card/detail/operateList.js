/**
 * 操作列表
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import Filter from './filter';
import { connect } from 'dva';
import getPagination from '../../../components/pagination';


class OperateList extends Component {

    onShowSizeChange = (current, size) => {
        const { dispatch } = this.props;
        dispatch({
            type: 'cardDetail/queryOperateList',
            payload: {
                current,
                size
            }
        });
    }

    pageChange = current => {
        const { dispatch } = this.props;
        dispatch({
            type: 'cardDetail/queryOperateList',
            payload: {
                current
            }
        });
    }

    render() {
        const { operateList, operateListColumns, operateListRowSelection, operateListPagination } = this.props.cardDetail;
        const { dispatch } = this.props;
        return (
            <div>
                <Filter
                    query={queryData => {
                        dispatch({
                            type: 'cardDetail/queryOperateList',
                            payload: { current: 1, query: { ...queryData } }
                        });
                    }}
                />
                <Table
                    rowSelection={operateListRowSelection}
                    columns={operateListColumns}
                    dataSource={operateList}
                    pagination={getPagination({
                        current: operateListPagination.current,
                        total: operateListPagination.total,
                        pageSize: operateListPagination.size,
                        onChange: this.pageChange,
                        onShowSizeChange: this.onShowSizeChange
                    })}
                    rowKey="id"
                />
            </div>
        );
    }
}

export default connect(
    ({ cardDetail }) => ({ cardDetail })
)(OperateList);

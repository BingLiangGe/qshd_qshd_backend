/**
 * 订单列表
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import Filter from './orderFilter';
import { connect } from 'dva';
import getPagination from '../../../components/pagination';


class OrderList extends Component {

    onShowSizeChange = (current, size) => {
        const { dispatch } = this.props;
        dispatch({
            type: 'cardDetail/queryOrderList',
            payload: {
                current,
                size
            }
        });
    }

    pageChange = current => {
        const { dispatch } = this.props;
        dispatch({
            type: 'cardDetail/queryOrderList',
            payload: {
                current
            }
        });
    }

    render() {
        const { orderList, orderListColumns, orderListRowSelection, orderListPagination } = this.props.cardDetail;
        const { dispatch } = this.props;
        return (
            <div>
                <Filter
                    query={queryData => {
                        dispatch({
                            type: 'cardDetail/queryOrderList',
                            payload: { current: 1, query: { ...queryData } }
                        });
                    }}
                />
                <Table
                    rowSelection={orderListRowSelection}
                    columns={orderListColumns}
                    dataSource={orderList}
                    pagination={getPagination({
                        current: orderListPagination.current,
                        total: orderListPagination.total,
                        pageSize: orderListPagination.size,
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
)(OrderList);

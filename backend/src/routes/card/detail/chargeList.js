/**
 * 充值列表
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import Filter from './filter';
import { connect } from 'dva';
import getPagination from '../../../components/pagination';


class ChargeList extends Component {

    onShowSizeChange = (current, size) => {
        const { dispatch } = this.props;
        dispatch({
            type: 'cardDetail/queryChargeList',
            payload: {
                current,
                size
            }
        });
    }

    pageChange = current => {
        const { dispatch } = this.props;
        dispatch({
            type: 'cardDetail/queryChargeList',
            payload: {
                current
            }
        });
    }

    render() {
        const { chargeList, chargeListColumns, chargeListRowSelection, chargeListPagination } = this.props.cardDetail;
        const { dispatch } = this.props;
        return (
            <div>
                <Filter
                    query={queryData => {
                        dispatch({
                            type: 'cardDetail/queryChargeList',
                            payload: { current: 1, query: { ...queryData } }
                        });
                    }}
                />
                <Table
                    rowSelection={chargeListRowSelection}
                    columns={chargeListColumns}
                    dataSource={chargeList}
                    pagination={getPagination({
                        current: chargeListPagination.current,
                        total: chargeListPagination.total,
                        pageSize: chargeListPagination.size,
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
)(ChargeList);

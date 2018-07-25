/**
 * 充值卡
 */
import React from 'react';
import { Table, Link } from 'antd';
import { connect } from 'dva';
import Filter from './filter';
import getPagination from '../../components/pagination';

class card extends React.Component {

    componentDidMount() {
        const { dispatch } = this.props;
        dispatch({
            type: 'card/querybase',
            payload: {
                current: 1,
                size: 10
            }
        });
    }

    onShowSizeChange = (current, size) => {
        const { dispatch } = this.props;
        dispatch({
            type: 'card/querybase',
            payload: {
                current,
                size
            }
        });
    }

    pageChange = current => {
        const { dispatch } = this.props;
        dispatch({
            type: 'card/querybase',
            payload: {
                current
            }
        });
    }

    render() {
        const { dispatch } = this.props;
        const { list, selectedRowKeys, columns, pagination } = this.props.card;
        const rowSelection = {
            selectedRowKeys,
            onChange: (selectedRowKeys, selectedRows) => {
                dispatch({
                    type: 'card/updateSelectedRowKeys',
                    payload: {
                        selectedRowKeys
                    }
                });
            },
        };

        return (
            <div className="content-inner">
                <Filter
                    keys={selectedRowKeys}
                    query={
                        queryData => dispatch({
                            type: 'card/querybase',
                            payload: {
                                query: queryData
                            }
                        })}
                    open={
                        selectedRowKeys => dispatch({
                            type: 'card/open',
                            payload: {
                                selectedRowKeys
                            }
                        })
                    }
                    close={
                        selectedRowKeys => dispatch({
                            type: 'card/close',
                            payload: {
                                selectedRowKeys
                            }
                        })
                    }
                    dele={
                        selectedRowKeys => dispatch({
                            type: 'card/dele',
                            payload: {
                                selectedRowKeys
                            }
                        })
                    }
                />
                <div>
                    <Table
                        rowSelection={rowSelection}
                        columns={columns}
                        dataSource={list}
                        pagination={getPagination({
                            current: pagination.current,
                            total: pagination.total,
                            pageSize: pagination.size,
                            onChange: this.pageChange,
                            onShowSizeChange: this.onShowSizeChange
                        })}
                        rowKey="id"
                    />
                </div>
            </div>
        );
    }
}

export default connect(
    ({ card }) => ({ card })
)(card);

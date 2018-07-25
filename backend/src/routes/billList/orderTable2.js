/**
 * 订单表格
 */
import React, { Component } from 'react';
import { Table } from 'antd';
import { connect } from 'dva';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import Modal from '../order/modal';

@onSetItemDecorator
class OrderTable extends Component {

    constructor(props, context) {
        super(props, context);
        this.state = {
            isShowModal: false,
            columns: [
                {
                    title: '序号',
                    dataIndex: 'index',
                    width: 70,
                },
                {
                    title: '订单号',
                    dataIndex: 'orderNo',
                    key: 'orderNo',
                },
                {
                    title: '用户昵称',
                    dataIndex: 'userName',
                    key: 'userName'
                },
                {
                    title: '投放点',
                    dataIndex: 'deviceLaunchAreaName',
                    key: 'deviceLaunchAreaName'
                },
                {
                    title: '设备MAC',
                    dataIndex: 'mac',
                    key: 'mac'
                },
                {
                    title: '支付费用',
                    dataIndex: 'amount',
                    render: text => `￥${text}`,
                    key: 'amount'
                },
                {
                    title: '支付时间',
                    dataIndex: 'payTime',
                    key: 'payTime'
                },
                {
                    title: '支付方式',
                    dataIndex: 'payTypeDesc',
                    key: 'payTypeDesc'
                },
                {
                    title: '收费名称',
                    dataIndex: 'serviceModeName',
                    key: 'serviceModeName'
                },
                {
                    title: '订单状态',
                    dataIndex: 'statusDesc',
                    key: 'statusDesc'
                },
                {
                    title: '操作',
                    key: 'opt',
                    render: (text, record) => (
                        <a onClick={() => this.edit(record.orderNo)}>详情</a>
                    )
                }
            ]
        };
    }

    onChange = (selectedRowKeys) => {
        const { dispatch } = this.props;
        dispatch({
            type: 'billList/select',
            payload: {
                selectedRowKeys,
            }
        });
    };

    edit = t => {
        if (t == null) {
            this.setState({ isShowModal: false });
            return;
        }
        const { dispatch, history } = this.props;
        dispatch({
            type: 'order/detail',
            payload: t
        });
        this.setState({ isShowModal: true });
    }

    pageChange = current => {
        const { dispatch } = this.props;
        dispatch({
            type: 'billList/billOrderListPageChange',
            payload: {
                current
            }
        });
    }

    pageSizeChange = (current, size) => {
        const { dispatch } = this.props;
        dispatch({
            type: 'billList/billOrderListPageChange',
            payload: {
                current,
                size
            }
        });
    }

    render() {
        const { isShowModal, columns } = this.state;
        const { data } = this.props.order;
        const { detailList, detailPagination: pagination, selectedOrderIds, detailData } = this.props.billList;
        const rowSelection = {
            onChange: this.onChange,
            selectedRowKeys: selectedOrderIds,
            getCheckboxProps: record => ({
                disabled: detailData.status !== 1
            }),
        };
        return (
            <div>
                <Table
                    dataSource={detailList}
                    columns={columns}
                    pagination={getPagination({
                        current: pagination.current,
                        onChange: this.pageChange,
                        total: pagination.total,
                        onShowSizeChange: this.pageSizeChange
                    })}
                    rowKey="id"
                    rowSelection={rowSelection}
                />
                <Modal
                    isShowModal={isShowModal}
                    data={data}
                    handleCancel={() => this.edit(null)}
                />
            </div>
        );
    }
}

OrderTable.propTypes = {

};

export default connect(
    ({ order, billList }) => ({ order, billList })
)(OrderTable);

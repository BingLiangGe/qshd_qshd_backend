import React, { Component } from 'react';
import { Table, Modal } from 'antd';
import { connect } from 'dva';
import { Link } from 'dva/router';
import getPagination from '../../../components/pagination';
import { onSetItemDecorator } from '../../../components/export';
import { tableScrollWidth } from "@/configs/config"

const confirm = Modal.confirm;

export const columns = [
    {
        title: '订单号',
        dataIndex: 'orderBaseListDto.orderNo',
        detailIndex: 'orderNo',
    },
    {
        title: '用户ID',
        dataIndex: 'orderBaseListDto.userId',
        key: 'id'
    },
    {
        title: '用户昵称',
        dataIndex: 'orderBaseListDto.userName',
        detailIndex: 'userName',
    },
    {
        title: '投放点',
        dataIndex: 'orderBaseListDto.deviceLaunchArea',
        detailIndex: 'deviceLaunchArea',
    },
    {
        title: '设备mac',
        dataIndex: 'orderBaseListDto.deviceMac',
        detailIndex: 'deviceMac',
    },
    {
        title: '支付费用',
        dataIndex: 'orderBaseListDto.pay',
        detailIndex: 'pay',
    },
    {
        title: '支付时间',
        dataIndex: 'orderBaseListDto.payTime',
        detailIndex: 'payTime',
    },
    {
        title: '支付类型',
        dataIndex: 'payTypeDesc',
        detailIndex: 'payType',
    },
    {
        title: '订单状态',
        dataIndex: 'orderStatus',
    },
    {
        title: '异常原因',
        dataIndex: 'abnormalReasonDesc',
    },
    {
        title: '操作',
        key: 'opt',
    },
];

@connect(({ abnormalOrder, loading }) => ({ abnormalOrder, loading }))
@onSetItemDecorator
export default class BaseTable extends Component {

    componentDidMount() {
        this.query();
    }

    query = () => {
        const { dispatch } = this.props;
        dispatch({
            type: 'abnormalOrder/queryList',
            payload: {
                beginTime: '',
                endTime: '',
            },
        });
    }

    openRefundModel = (record) => {
        const { dispatch } = this.props;
        dispatch({
            type: 'abnormalOrder/updateState',
            payload: {
                refundVisible: true,
                refundItem: record,
            }
        });
    }

    endOrder = (record) => {
        const { dispatch } = this.props;
        confirm({
            title: '完成订单',
            content: '你确定要将订单状态转为已完成吗?',
            onOk() {
                dispatch({
                    type: 'abnormalOrder/finish',
                    payload: record.orderBaseListDto.orderNo,
                });
            },
        });
    }


    renderOpt = (text, record) => (
        <div>
            <a onClick={() => this.openRefundModel(record)} style={{ marginRight: '1em' }}>发起退款</a>
            <a onClick={() => this.endOrder(record)} style={{ marginRight: '1em' }}>已完成</a>
            <Link to={`/abnormalOrder/${record.orderBaseListDto.orderNo}`}>详情</Link>
        </div>
    )

    columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)

    rowKeysChange = (selectedRowKeys) => {
        const { dispatch } = this.props;
        dispatch({
            type: 'abnormalOrder/updateState',
            payload: {
                selectedRowKeys,
            }
        });
    }

    pageChange = (currentPage) => {
        const { dispatch } = this.props;
        dispatch({
            type: 'abnormalOrder/queryList',
            payload: {
                currentPage,
            }
        });
    }

    showpageSizeChange = (currentPage, pagesize) => {
        const { dispatch } = this.props;
        dispatch({
            type: 'abnormalOrder/queryList',
            payload: {
                currentPage: 1,
                pagesize,
            }
        });
    }

    render() {
        const { abnormalOrder, loading } = this.props;
        const { list, selectedRowKeys, queryParams: { currentPage, pagesize, total } } = abnormalOrder;
        const newColumns = this.getColumns(this.columns)
        return (
            <Table
                scroll={tableScrollWidth(newColumns.length)}
                dataSource={list}
                columns={newColumns}
                rowSelection={{
                    onChange: this.rowKeysChange,
                    selectedRowKeys,
                }}
                rowKey={record => record.orderBaseListDto.orderNo}
                loading={loading.effects['abnormalOrder/queryList']}
                pagination={
                    getPagination({
                        current: currentPage,
                        size: pagesize,
                        total,
                        onChange: this.pageChange,
                        onShowSizeChange: this.showpageSizeChange
                    })
                }
            />
        );
    }
}


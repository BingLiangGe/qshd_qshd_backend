/**
 * Created by C:\Users\Peng on 2020/04/29.
 */

import React, { Component } from 'react'
import { Table } from 'antd'
import { Link } from 'dva/router'
import { defaultData } from '../../services/distributionRecord'
import getPagination from '../../components/pagination'
import { onSetItemDecorator } from '../../components/export'
import { tableDecorator } from '../../components/tableDecorator'
import { tableScrollWidth } from "@/configs/config"
import moment from "moment"


export const columns = [
    {
        title: '订单号',
        key: 'chargeOrderNo',
        dataIndex: 'chargeOrderNo',
        render: t => t !== null ? t : "---"
    },
    {
        title: '创建时间',
        key: 'ctime',
        dataIndex: 'ctime',
        render: t => t !== null ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---"
    },
    {
        title: '分润账单时间',
        key: 'dealTime',
        dataIndex: 'dealTime',
        render: t => t !== null ? moment(t).format("YYYY-MM-DD HH:mm:ss") : "---"
    },
    {
        title: '实付金额',
        key: 'fee',
        dataIndex: 'fee',
        render: t => t !== null ? t : "---"
    },
    {
        title: '优惠金额',
        key: 'discountMoney',
        dataIndex: 'discountMoney',
        render: t => t !== null ? t : "---"
    },
    {
        title: '订单类型',
        key: 'orderType',
        dataIndex: 'orderType',
        render: t => t === 1 ? "自费" : t === 2 ? "企业代缴" : "---"
    },
    {
        title: '分润类型',
        key: 'type',
        dataIndex: 'type',
        render: t => t === 0 ? "未分润" : t === 1 ? "已分润" : t === 2 ? "退还分润" : "---"
    },
    {
        title: '站长ID',
        key: 'stationUserId',
        dataIndex: 'stationUserId',
        render: t => t !== null ? t : "---"
    },
    {
        title: '站长分润金额',
        key: 'shareStationUser',
        dataIndex: 'shareStationUser',
        render: t => t !== null ? t : "---"
    },
    // {
    //     title: '代理商ID',
    //     key: 'agentId',
    //     dataIndex: 'agentId',
    //     render: t => t !== null ? t : "---"
    // },
    // {
    //     title: '代理商分润金额',
    //     key: 'shareAgent',
    //     dataIndex: 'shareAgent',
    //     render: t => t !== null ? t : "---"
    // },
    {
        title: '备注',
        width: "10%",
        key: 'remark',
        dataIndex: 'remark',
        render: t => t !== null ? t : "---"
    },
    // {
    //     title: '订单类型名称',
    //     key: 'walletName',
    //     dataIndex: 'walletName',
    //     render: t => t !== null ? t : "---"
    // },
    // {
    //     title: '支付类型',
    //     key: 'payType',
    //     dataIndex: 'payType',
    //     render: (t, r) =>
    //         t === 1 ? "微信公众号"
    //             : t === 2 ? "APP微信支付"
    //             : t === 3 ? "支付宝支付"
    //                 : t === 4 ? "充值卡支付"
    //                     : t === 5 ? "余额支付"
    //                         : t === 6 ? "微信支付"
    //                             : t === 7 ? "优惠金额支付"
    //                                 : t === 8 ? "钱包和优惠金额支付"
    //                                     : t === 9 ? "微信H5支付"
    //                                         : t === 10 ? "美团端支付"
    //                                             : "---"
    // },
    {
        title: '用户id',
        key: 'userId',
        dataIndex: 'userId',
        render: t => t !== null ? t : "---"
    },
    {
        title: '用户名称',
        key: 'userName',
        dataIndex: 'userName',
        render: t => t !== null ? t : "---"
    },
    {
        title: '地区',
        key: 'province',
        dataIndex: 'province',
        render: (t, r) => t !== null ? (t + (r.city !== null ? "-" + r.city : "")) : "---"
    }
    // {
    //     title: '商户单号',
    //     key: 'outTradeNo',
    //     dataIndex: 'outTradeNo',
    //     render: t => t !== null ? t : "---"
    // },
    // {
    //     title: '交易单号',
    //     key: 'tradeNo',
    //     dataIndex: 'tradeNo',
    //     render: t => t !== null ? t : "---"
    // },
    // {
    //     title: '优惠券SN兑换码',
    //     key: 'couponKey',
    //     dataIndex: 'couponKey',
    //     render: t => t !== null ? t : "---"
    // }
    // {
    //     title: '操作',
    //     key: 'opt'
    // }
]


@tableDecorator
@onSetItemDecorator
class IndexTable extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1, size: 20
        }
        this.queryApi = 'distributionRecord/query'
        this.columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys)
    }

    renderOpt = (text, record) => (
        <div>
            <Link to={`/distributionRecord/${record.sno}`}>详情</Link>
        </div>
    )

    render() {
        const { select, selectedRowKeys, distributionRecord: { list, pagination }, notShow = [], loading, ...props } = this.props
        const { current } = this.state
        const rowSelection = select ? {
            onChange: this.onChange,
            selectedRowKeys
        } : null
        const newColumns = this.getColumns(this.columns.filter(c => !notShow.includes(c.key)))
        return (
            <div>
                <Table
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={list}
                    columns={newColumns}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: pagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    // rowSelection={rowSelection}
                    loading={loading.effects[this.queryApi]}
                    {...props}
                    rowKey="id"
                />
            </div>
        )
    }
}

export default IndexTable


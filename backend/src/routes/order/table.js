/**
 * 设备表格
 */
import React, { Component } from "react";
import { Table, Popconfirm, message } from "antd";
import { connect } from "dva";
import Modal from "./modal";
import {
    detail,
    defaultData,
    finish,
    lose,
    recovery,
    api as apiPaths
} from "../../services/order";
import getPagination from "../../components/pagination";
import { onSetItemDecorator } from "../../components/export";
import { tableDecorator } from "../../components/tableDecorator";
import { isBoliweiVersion } from "../../components/permissionControl";
import { isSuccess } from "../../configs/error";

export const columns = [
    {
        title: "订单号",
        dataIndex: "orderBaseListDto.orderNo",
        key: "orderNo",
        render: text => text || "---"
    },
    {
        title: "用户ID",
        dataIndex: "orderBaseListDto.userId",
        key: "userId",
        render: text => text || "---"
    },
    {
        title: "用户昵称",
        dataIndex: "orderBaseListDto.userName",
        key: "userName",
        render: text => text || "---"
    },
    {
        title: "订单类型",
        dataIndex: "orderTypeName",
        key: "orderTypeName",
        render: text => text || "---"
    },

    {
        title: "租借地点",
        dataIndex: "leaseLocation",
        key: "leaseLocation",
        render: text => text || "---"
    },
    {
        title: "电池条码",
        dataIndex: "barCode",
        key: "barCode",
        render: text => text || "---"
    },
    {
        title: "归还地点",
        dataIndex: "returnCabinetName",
        key: "returnCabinetName",
        render: text => text || "---"
    },
    // {
    // 	title: '投放点',
    // 	dataIndex: 'orderBaseListDto.deviceLaunchArea',
    // 	key: 'deviceLaunchArea'
    // },
    // {
    // 	title: '设备MAC',
    // 	dataIndex: 'orderBaseListDto.deviceMac',
    // 	key: 'deviceMac'
    // },
    // {
    // 	title: '支付费用',
    // 	dataIndex: 'orderBaseListDto.pay',
    // 	render: text => `￥${text}`,
    // 	key: 'pay'
    // },
    /*	{
              title: '支付时间',
              dataIndex: 'orderBaseListDto.payTime',
              key: 'payTime'
          },*/
    {
        title: "下单时间",
        dataIndex: "orderBaseListDto.ctime",
        key: "ctime",
        render: text => text || "---"
    },
    {
        title: "订单时长(分钟)",
        dataIndex: "orderBaseListDto.rentalDuration",
        key: "orderBaseListDto.rentalDuration",
        render: text => text || "---"
    },
    {
        width: "100px",
        title: "异常原因",
        dataIndex: "orderBaseListDto.remark",
        key: "orderBaseListDto.remark",
        render: text => text || "---"
    },
    // {
    // 	title: '收费名称',
    // 	dataIndex: 'orderBaseListDto.serviceMode',
    // 	key: 'serviceMode'
    // },
    {
        title: "订单状态",
        dataIndex: "orderStatus",
        key: "orderStatus",
        render: text => text || "---"
    },
    {
        title: "操作",
        key: "opt",
        width: 100
    }
];

@connect(({ order }) => ({ order }))
@tableDecorator
@onSetItemDecorator
class OrderTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1,
            size: 20
        };
        this.isBoliwei = isBoliweiVersion(props.permissions, apiPaths.finish);
        this.queryApi = "order/query";
    }

    columns = columns.map(c =>
        c.key === "opt" ? { ...c, render: this.renderOpt } : c
    );

    edit = async orderNo => {
        if (!orderNo) {
            this.setState({ isShowModal: false });
            return;
        }
        const res = await detail(orderNo);
        if (isSuccess(res)) {
            this.setState({ isShowModal: true, edit: res.data });
        }
    };

    finsh = async orderNo => {
        const res = await finish(orderNo);
        if (res.code === "200") {
            message.success("订单已结束");
            this.query();
        } else message.error(res.message);
    };

    lose = async orderNo => {
        const res = await detail(orderNo);
        if (res.code === "200") {
            const { dispatch } = this.props;
            dispatch({
                type: "order/withdrawing",
                payload: {
                    orderNo: orderNo
                }
            });
            // dispatch({ type: 'query' });
        }
    };

    recovery = async orderNo => {
        const res = await recovery(orderNo);
        if (isSuccess(res)) {
            const { dispatch } = this.props;
            message.success("订单恢复成功")
            dispatch({
                type: "order/query",
                payload: {
                    currentPage: 1,
                    pagesize: 20,
                    total: 1
                }
            });
        }

    };

    query = () => {
        // 请求数据
        const { dispatch, queryData } = this.props;
        const { current, size, defaultQuery } = this.state;
        dispatch({
            type: this.queryApi,
            payload: {
                ...defaultQuery,
                ...queryData,
                currentPage: current,
                pagesize: size
            }
        });
    };

    onChange = selectedRowKeys => {
        this.props.select(selectedRowKeys);
    };

    showColumns = columns.map(c =>
        c.key === "opt"
            ? { ...c, render: (text, record) => this.renderOpt(text, record) }
            : c
    );

    renderOpt = (text, record) => {
        const isBoliwei = isBoliweiVersion(this.props.permissions, apiPaths.finish);
        return (
            <div>
                {/*{(record.orderBaseListDto && record.orderBaseListDto.status === 4 && isBoliwei) && (*/}
                <div>
                    {record.orderBaseListDto && record.orderBaseListDto.status === 4 && (
                        <Popconfirm
                            title="确定终止正在使用的订单吗？"
                            onConfirm={() => this.finsh(record.orderBaseListDto.orderNo)}
                            okText="确定"
                            cancelText="取消"
                        >
                            <a style={{ marginRight: "10px" }}>结束订单</a>
                        </Popconfirm>
                    )}

                    {record.orderBaseListDto && record.orderBaseListDto.status === 4 && (
                        <Popconfirm
                            title="请确定该用户电池丢失?确认后会把该用户的押金,租金清空!"
                            onConfirm={() => this.lose(record.orderBaseListDto.orderNo)}
                            okText="确定"
                            cancelText="取消"
                        >
                            <a style={{ marginRight: "10px" }}>丢失</a>
                        </Popconfirm>
                    )}
                </div>

                <div style={{ marginTop: "5px" }}>
                    {record.orderStatus === "手动结束" ? (
                        <Popconfirm
                            title="确定恢复订单?"
                            onConfirm={() => this.recovery(record.orderBaseListDto.orderNo)}
                            okText="确定"
                            cancelText="取消"
                        >
                            <a style={{ marginRight: "10px" }}>恢复订单</a>
                        </Popconfirm>
                    ) : null}
                    <a onClick={() => this.edit(record.orderBaseListDto.orderNo)}>详情</a>
                </div>
            </div>
        );
    };

    render() {
        const {
            select,
            selectedRowKeys,
            dispatch,
            order: { list = [], pagination },
            notShow = [],
            loading,
            permissions,
            ...props
        } = this.props;
        const {
            current,
            isShowModal,
            isShowModal2,
            edit,
            userName,
            orderNo
        } = this.state;
        const rowSelection = select
            ? {
                onChange: this.onChange,
                selectedRowKeys
            }
            : null;
        return (
            <div>
                <Table
                    dataSource={list}
                    columns={this.getColumns(
                        this.showColumns.filter(c => !notShow.includes(c.key))
                    )}
                    // columns={this.showColumns.filter(c => !notShow.includes(c.key))}
                    pagination={getPagination({
                        current,
                        onChange: this.pageChange,
                        total: pagination.total,
                        onShowSizeChange: this.pagesizgeChange
                    })}
                    rowSelection={rowSelection}
                    {...props}
                    loading={loading.effects[this.queryApi]}
                    rowKey={["orderBaseListDto.orderNo"]}
                />
                <Modal
                    isShowModal={isShowModal}
                    data={edit}
                    permissions={permissions}
                    handleCancel={() => this.edit(null)}
                />

                {/* <Modal
          title="押金清零确认"
          visible={isShowModal2}
          onOk={() =>dispatch({
            type: 'order/withdrawing',
            payload: {
              orderNo:orderNo
            }
          },this.setState({
            isShowModal2: false,
          }))

          }
          onCancel={() =>
            this.setState({
              isShowModal2: false,
            })
          }
          okButtonProps={{ disabled: true }}
          cancelButtonProps={{ disabled: true }}
        >
          <p>“{userName}”的电池 是否丢失？电池丢失后将会把用户的押金、租金清空。</p>
        </Modal>*/}
            </div>
        );
    }
}

OrderTable.propTypes = {};

export default OrderTable;

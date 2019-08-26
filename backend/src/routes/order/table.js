/**
 * 设备表格
 */
import React, { Component } from "react";
import { Table, Popconfirm, message, Modal, Input, Form, Tooltip } from "antd";
import { connect } from "dva";
import PageModal from "./modal";
import ReasonModal from '../../components/reasonModal';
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
import { tableScrollWidth } from "@/configs/config"

const TextArea = Input.TextArea;

const sty = {
    textArea: {
        resize: 'none',
    },
    countsSpan: {
        textAlign: "right",
        float: "right"
    },
    loseProsent: {
        marginBottom: "20px",
        color: "#C70000",
    },
}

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
        render: t => {
            const text = t && t.length > 10 ? t.substr(0, 10) + "..." : (t || "---")
            return (
                <Tooltip title={t ? <div style={{ overflowWrap: "break-word" }}>{t}</div> : null}>
                    <span>{text}</span>
                </Tooltip>
            )
        }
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

//结束原因
const endReason = [
    "电池被吞",
    "电池占用",
]

//恢复原因
const recoveryReason = [
    "误操作",
]
@Form.create()
@connect(({ order }) => ({ order }))
@tableDecorator
@onSetItemDecorator
class OrderTable extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            defaultQuery: { ...defaultData.query },
            current: 1,
            size: 20,
            refundVisible: 0,
            loseVisible: false,
            inputCounts: 0,//使用说明内容输入个数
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

    lose = async () => {
        const { loseVisible } = this.state
        const { form: { validateFieldsAndScroll }, dispatch } = this.props
        const res = await detail(loseVisible);
        if (res.code === "200") {
            validateFieldsAndScroll((err, values) => {
                if (err) {
                    return;
                }
                new Promise((resolve, reject) => {
                    dispatch({
                        type: "order/withdrawing",
                        payload: {
                            orderNo: loseVisible,
                            reason: values.reason
                        },
                        resolve
                    });
                }).then(res => {
                    this.setState({ loseVisible: false })
                })
            })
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
                        <a style={{ marginRight: "10px" }}
                            onClick={() => this.setState({ refundVisible: { idx: 1, msg: record.orderBaseListDto } })}
                        >结束订单</a>
                    )}

                    {record.orderBaseListDto && record.orderBaseListDto.status === 4 && (
                        // <Popconfirm
                        //     title="请确定该用户电池丢失?确认后会把该用户的押金,租金清空!"
                        //     onConfirm={() => this.lose(record.orderBaseListDto.orderNo)}
                        //     okText="确定"
                        //     cancelText="取消"
                        // >
                        //     <a style={{ marginRight: "10px" }}>丢失</a>
                        // </Popconfirm>
                        <a style={{ marginRight: "10px" }} onClick={() => this.setState({ loseVisible: record.orderBaseListDto.orderNo })}>丢失</a>
                    )}
                </div>

                <div style={{ marginTop: "5px" }}>
                    {record.orderStatus === "手动结束" ? (
                        <a style={{ marginRight: "10px" }}
                            onClick={() => this.setState({ refundVisible: { idx: 2, msg: record.orderBaseListDto } })}
                        >恢复订单</a>
                    ) : null}
                    <a onClick={() => this.edit(record.orderBaseListDto.orderNo)}>详情</a>
                </div>
            </div>
        );
    };

    modalHandleOk = (stationValue) => {
        const { refundVisible } = this.state
        const { dispatch } = this.props
        new Promise((resolve) => {
            dispatch({
                type: `order/${refundVisible.idx === 1 ? "finish" : "recovery"}`,
                payload: {
                    reason: stationValue,
                    orderNo: refundVisible.msg.orderNo
                },
                resolve
            })
        }).then(res => {
            message.success(`${refundVisible.idx === 1 ? "结束订单" : "恢复订单"}成功`);
            this.setState({ refundVisible: 0 })
            this.query();
        })
    }

    textAreaChange = (rule, value, callback) => {
        if (!value) {
            this.setState({ inputCounts: 0, stationValue: "" })
            callback()
            return
        }
        let val = value.replace(/(^\s*)|(\s*$)/g, "");
        if (val.length > 100) {
            val = val.substr(0, 100)
        }
        this.props.form.setFieldsValue({ [rule.field]: val })
        this.setState({ inputCounts: val.length, stationValue: val })
        callback()
    }

    render() {
        const {
            select,
            selectedRowKeys,
            dispatch,
            order: { list = [], pagination },
            notShow = [],
            loading,
            permissions,
            form: { getFieldDecorator },
            ...props
        } = this.props;
        const {
            current,
            isShowModal,
            isShowModal2,
            edit,
            userName,
            orderNo,
            refundVisible,
            loseVisible,
            inputCounts,
        } = this.state;
        const rowSelection = select
            ? {
                onChange: this.onChange,
                selectedRowKeys
            }
            : null;
        const reasonMsg = refundVisible.idx === 1 ? endReason : recoveryReason
        const modalTitle = refundVisible.idx === 1 ? "结束订单" : "恢复订单"
        const inputErrorMessage = `请输入${refundVisible.idx === 1 ? "结束订单" : "恢复订单"}原因`
        const loadingModal = loading.effects[`order/${refundVisible.idx === 1 ? "finish" : "recovery"}`]
        const newColumns = this.getColumns(this.showColumns.filter(c => !notShow.includes(c.key)))
        return (
            <div>
                <Table
                    scroll={tableScrollWidth(newColumns.length)}
                    dataSource={list}
                    columns={newColumns}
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
                <PageModal
                    isShowModal={isShowModal}
                    data={edit}
                    permissions={permissions}
                    handleCancel={() => this.edit(null)}
                />

                {
                    refundVisible ?
                        <ReasonModal
                            refundVisible={refundVisible} //是否显示隐藏modal
                            reasonMsg={reasonMsg} //原因列表
                            modalTitle={modalTitle} //弹窗title
                            inputErrorMessage={inputErrorMessage} //输入框错误提示信息
                            loadingModal={loadingModal} //加载loading
                            dispatch={dispatch}
                            modalHandleOk={this.modalHandleOk} //确定回调函数
                            cancel={() => this.setState({ refundVisible: 0 })} //取消回调函数
                            HeaderContent={
                                <p style={{ color: "#999", marginBottom: "10px" }}>选择{refundVisible.idx === 1 ? "结束" : "恢复"}用户 <span style={{ fontWeight: "bold" }}>“ {refundVisible.msg.userName} ”</span> 订单原因</p>
                            }
                            otherCounts={30}
                        />
                        : null
                }
                {
                    loseVisible ?
                        <Modal
                            title="丢失确认"
                            visible={loseVisible}
                            onCancel={() => this.setState({ loseVisible: false })}
                            onOk={this.lose}
                            maskClosable={false}
                            confirmLoading={loading.effects["order/withdrawing"]}
                        >
                            <div style={sty.fullWidth}>
                                <p style={sty.loseProsent}>请确定该用户电池丢失? 确认后会把该用户的押金, 租金清空! </p>
                                <Form style={{ flex: '0 0 100%' }}>
                                    <Form.Item
                                        label=""
                                    >
                                        {getFieldDecorator('reason', {
                                            rules: [
                                                { required: true, message: "请填写备注", whitespace: true },
                                                { validator: this.textAreaChange }
                                            ],
                                        })(
                                            <TextArea
                                                disabled={loadingModal}
                                                autosize={{ minRows: 4 }}
                                                style={sty.textArea}
                                                placeholder="请填写备注"
                                            />
                                        )}
                                        <p style={sty.countsSpan}>{inputCounts}/{100}</p>
                                    </Form.Item>
                                </Form>
                            </div>
                        </Modal>
                        : null
                }
            </div>
        );
    }
}

OrderTable.propTypes = {};

export default OrderTable;

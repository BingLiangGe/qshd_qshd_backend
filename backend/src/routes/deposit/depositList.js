/**
 * 订单列表
 */
import React, { Component } from 'react';
import { Link } from 'dva/router';
import { Form, Row, Col, Table, Modal } from 'antd';
import Filter from './depositFilter';
import { connect } from 'dva';
import getPagination from '../../components/pagination';
import { onSetItemDecorator } from '../../components/export';
import { queryDepositDetail } from "../../services/deposit";
import moment from "moment"

const FormItem = Form.Item;

const formItemLayout = {
    labelCol: {
        span: 10,
    },
    wrapperCol: {
        span: 14,
    },
};

export let columns = [
    {
        title: '押金单号',
        dataIndex: 'chargeOrderNo',
        key: 'chargeOrderNo',
        render: t => t || "---",
    },
    {
        title: '用户ID',
        dataIndex: 'userId',
        key: 'userId',
        render: t => t || "---",
    },
    {
        title: '用户昵称',
        dataIndex: 'nickName',
        key: 'nickName',
        render: t => t || "---",
    },
    {
        title: '押金金额',
        dataIndex: 'money',
        key: 'money',
        render: t => t || "---",
    },
    {
        title: '手机号码',
        dataIndex: 'mobile',
        key: 'mobile'
    },
    {
        title: '支付时间',
        dataIndex: 'payTime',
        key: 'payTime',
        render: t => t || "---",
    },
    {
        title: '支付方式',
        dataIndex: 'payType',
        key: 'payType',
        render: t => t || "---",
    },
    {
        title: '押金状态',
        dataIndex: 'statusDesc',
        key: 'statusDesc',
        render: t => t || "---",
    },
    {
        title: '失败原因',
        dataIndex: 'remake',
        key: 'remake',
        render: t => t || "---",
    },
    {
        title: '退款时间',
        dataIndex: 'refundTime',
        key: 'refundTime',
        render: t => t || "---"
    },
    {
        title: '退款状态',
        dataIndex: 'resultCode',
        key: 'resultCode',
        render: t => t === "SUCCESS" ? "成功" : t === "FAIL" ? "失败" : "---",
    },
    {
        title: '退款原因',
        width: '15%',
        dataIndex: 'reason',
        key: 'reason',
        render: t => t || "---",
    }
];

@onSetItemDecorator
class DepositList extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            modalVisible: false,
            modalVisible2: false,
            modalVisible3: false,
            queryData: {}
        };
        columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)
    }
    onShowSizeChange = (current, size) => {
        const { dispatch } = this.props;
        const { queryData } = this.state
        dispatch({
            type: 'deposit/queryDepositList',
            payload: {
                current,
                size,
                query: { ...queryData }
            }
        });
    }

    renderOpt = (text, record) => (
        <Link to={`/depositList/${record.chargeOrderNo}`}>详情</Link>
    )

    pageChange = (current, size) => {
        const { dispatch } = this.props;
        const { queryData } = this.state
        dispatch({
            type: 'deposit/queryDepositList',
            payload: {
                current,
                size,
                query: { ...queryData }
            }
        });
    }

    render() {
        const { list, pagination, selectedRowKeys, item, modalVisible, modalVisible2, modalVisible3 } = this.props.deposit;
        const { dispatch, loading, user } = this.props;
        const { queryData } = this.state
        const { status } = queryData
        if (status === "1") {
            let arr = []
            columns.forEach(c => {
                if (!(c.key === 'remake' || c.key === 'refundTime' || c.key === 'resultCode' || c.key === 'reason')) {
                    arr.push(c)
                }
            })
            this.columns = arr
        } else {
            this.columns = columns
        }

        const rowSelection = {
            type: 'radio',
            selectedRowKeys,
            onChange: (selectedRowKeys, selectedRows) => {
                dispatch({
                    type: 'deposit/selectChange',
                    payload: { selectedRowKeys }
                });
            }
        };
        return (
            <div>
                <Filter
                    query={queryData => {
                        this.setState({
                            queryData
                        })
                        dispatch({
                            type: 'deposit/queryDepositList',
                            payload: { current: 1, query: { ...queryData } }
                        });
                    }}
                    user={user}
                    refund={() => {
                        dispatch({
                            type: 'deposit/refund'
                        });
                    }}
                    lose={() => {
                        dispatch({
                            type: 'deposit/lose'
                        });
                    }}
                    exportTitle="depositListExport"
                />
                <Table
                    rowSelection={rowSelection}
                    columns={this.columns}
                    dataSource={list}
                    pagination={getPagination({
                        current: pagination.current,
                        total: pagination.total,
                        pageSize: pagination.size,
                        onChange: this.pageChange,
                        onShowSizeChange: this.onShowSizeChange
                    })}
                    loading={loading.effects['deposit/queryDepositList']}
                    rowKey="chargeOrderNo"
                />
                <Modal
                    title="押金退款"
                    visible={modalVisible}
                    onOk={() => dispatch({
                        type: 'deposit/sureRefund',
                        payload: {
                            modalVisible: false
                        }
                    })}
                    onCancel={() => dispatch({
                        type: 'deposit/querySuccess',
                        payload: {
                            modalVisible: false
                        }
                    })}
                >
                    <Form layout="horizontal">
                        <Row gutter={16}>
                            <Col span={12}>
                                <FormItem label="用户昵称" hasFeedback {...formItemLayout}>
                                    {item.nickName}
                                </FormItem>
                            </Col>
                            <Col span={12}>
                                <FormItem label="押金金额" hasFeedback {...formItemLayout}>
                                    {item.money}
                                </FormItem>
                            </Col>
                            <Col span={12}>
                                <FormItem label="手机号" hasFeedback {...formItemLayout}>
                                    {item.mobile}
                                </FormItem>
                            </Col>
                            <Col span={12}>
                                <FormItem label="支付方式" hasFeedback {...formItemLayout}>
                                    {item.payType}
                                </FormItem>
                            </Col>
                            <Col span={12}>
                                <FormItem label="支付时间" hasFeedback {...formItemLayout}>
                                    {item.payTime}
                                </FormItem>
                            </Col>
                        </Row>
                    </Form>
                </Modal>
                <Modal
                    title="押金清零确认"
                    visible={modalVisible2}
                    onOk={() => dispatch({
                        type: 'deposit/withdrawing',
                        payload: {
                            modalVisible2: false,
                        }
                    })}
                    onCancel={() => dispatch({
                        type: 'deposit/querySuccess',
                        payload: {
                            modalVisible2: false
                        }
                    })}
                    okButtonProps={{ disabled: true }}
                    cancelButtonProps={{ disabled: true }}
                >
                    <p>“{item.nickName}”的电池 是否丢失？电池丢失后将会把用户的押金、租金清空。</p>
                </Modal>
                <Modal
                    title="清除成功"
                    visible={modalVisible3}
                    onOk={() => dispatch({
                        // type: 'deposit/withdrawing',
                        payload: {
                            modalVisible3: false,
                        }
                    })}
                    // onCancel={() => dispatch({
                    //   type: 'deposit/querySuccess',
                    //   payload: {
                    //     modalVisible3: false
                    //   }
                    // })}
                    okButtonProps={{ disabled: true }}
                    cancelButtonProps={{ disabled: true }}
                >
                    <p>清除押金:{item.money}</p>
                    <p>清除月租:{item.fee}</p>
                </Modal>
            </div>
        );
    }
}

export default connect(
    ({ deposit, loading, app }) => ({ deposit, loading, user: app.user, tableDisplay: deposit.tableDisplay })
)(DepositList);

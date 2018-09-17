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

const FormItem = Form.Item;

const formItemLayout = {
    labelCol: {
        span: 10,
    },
    wrapperCol: {
        span: 14,
    },
};

export const columns = [
    {
		title: '押金单号',
		dataIndex: 'chargeOrderNo',
		key: 'chargeOrderNo'
	},
	{
		title: '用户昵称',
		dataIndex: 'nickName',
		key: 'nickName'
	},
	{
		title: '押金金额',
		dataIndex: 'money',
		key: 'money'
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
	},
	{
		title: '支付方式',
		dataIndex: 'payType',
		key: 'payType',
    },
    {
		title: '押金状态',
		dataIndex: 'statusDesc',
		key: 'statusDesc',
	}
];

@onSetItemDecorator
class DepositList extends Component {

    onShowSizeChange = (current, size) => {
        const { dispatch } = this.props;
        dispatch({
            type: 'deposit/queryDepositList',
            payload: {
                current,
                size
            }
        });
    }

    renderOpt = (text, record) => (
		<Link to={`/depositList/${record.chargeOrderNo}`}>详情</Link>
	)

    columns = columns.map(c => c.key === 'opt' ? { ...c, render: this.renderOpt } : c)

    pageChange = current => {
        const { dispatch } = this.props;
        dispatch({
            type: 'deposit/queryDepositList',
            payload: {
                current
            }
        });
    }

    render() {
        const { list, pagination, selectedRowKeys, item, modalVisible } = this.props.deposit;
		const { dispatch, loading, user } = this.props;
      console.dir(this)
      console.dir(columns)
		console.dir(this.getColumns(columns))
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
                    exportTitle="depositListExport"
                />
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
            </div>
        );
    }
}

export default connect(
    ({ deposit, loading, app }) => ({ deposit, loading, user: app.user, tableDisplay: deposit.tableDisplay })
)(DepositList);

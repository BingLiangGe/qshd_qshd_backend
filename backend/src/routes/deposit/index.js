/**
 * Created by C:\Users\admin on 2019/01/30.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { Col, Form, Modal, Row, message } from "antd";

const FormItem = Form.Item

const formItemLayout = {
    labelCol: {
        span: 10
    },
    wrapperCol: {
        span: 14
    }
}

@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: {
                status: 1
            },
        };
    }

    queryChange = queryData => {
        this.setState({ queryData });
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'deposit/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    render() {
        const { queryData } = this.state;
        const { deposit, loading, dispatch, user } = this.props;
        const { selectedRowKeys, item, modalVisible, modalVisible2, modalVisible3, tableDisplay } = deposit;

        return (
            <div className="content-inner">
                <Filter
                    select={ this.select }
                    queryData={ queryData }
                    user={ user }
                    refund={ () => {
                        dispatch({
                            type: 'deposit/refund'
                        })
                    } }
                    lose={ () => {
                        dispatch({
                            type: 'deposit/lose'
                        })
                    } }
                    keys={ selectedRowKeys }
                    deposit={ deposit }
                    query={ this.queryChange }
                    dispatch={ dispatch }
                    exportTitle={ 'depositListExport' }
                />
                <Table
                    select={ this.select }
                    deposit={ deposit }
                    selectedRowKeys={ selectedRowKeys }
                    queryData={ queryData }
                    loading={ loading }
                    dispatch={ dispatch }
                    exportTitle={ 'depositListExport' }
                />

                <Modal
                    title="押金退款"
                    visible={ modalVisible }
                    onOk={ () =>
                        new Promise((resolve, reject) => {
                            dispatch({
                                type: 'deposit/sureRefund',
                                resolve
                            })
                        }).then(res => {
                            if (res) {
                                message.success("操作退款成功")
                                this.setState({
                                    queryData: { ...queryData, random: Math.random() }
                                })
                            }
                        })
                    }
                    onCancel={ () => dispatch({
                        type: 'deposit/set',
                        payload: {
                            modalVisible: false
                        }
                    }) }
                >
                    <Form layout="horizontal">
                        <Row gutter={ 16 }>
                            <Col span={ 12 }>
                                <FormItem label="用户昵称" hasFeedback { ...formItemLayout }>
                                    { item.nickName }
                                </FormItem>
                            </Col>
                            <Col span={ 12 }>
                                <FormItem label="押金金额" hasFeedback { ...formItemLayout }>
                                    { item.money }
                                </FormItem>
                            </Col>
                            <Col span={ 12 }>
                                <FormItem label="手机号" hasFeedback { ...formItemLayout }>
                                    { item.mobile }
                                </FormItem>
                            </Col>
                            <Col span={ 12 }>
                                <FormItem label="支付方式" hasFeedback { ...formItemLayout }>
                                    { item.payType }
                                </FormItem>
                            </Col>
                            <Col span={ 12 }>
                                <FormItem label="支付时间" hasFeedback { ...formItemLayout }>
                                    { item.payTime }
                                </FormItem>
                            </Col>
                        </Row>
                    </Form>
                </Modal>
                <Modal
                    title="押金清零确认"
                    visible={ modalVisible2 }
                    onOk={ () => dispatch({
                        type: 'deposit/withdrawing',
                        payload: {
                            modalVisible2: false
                        }
                    }) }
                    onCancel={ () => dispatch({
                        type: 'deposit/set',
                        payload: {
                            modalVisible2: false
                        }
                    }) }
                    okButtonProps={ { disabled: true } }
                    cancelButtonProps={ { disabled: true } }
                >
                    <p>“{ item.nickName }”的电池 是否丢失？电池丢失后将会把用户的押金、租金清空。</p>
                </Modal>
                <Modal
                    title="清除成功"
                    visible={ modalVisible3 }
                    onOk={ () => dispatch({
                        // type: 'deposit/withdrawing',
                        payload: {
                            modalVisible3: false
                        }
                    }) }
                    // onCancel={() => dispatch({
                    //   type: 'deposit/set',
                    //   payload: {
                    //     modalVisible3: false
                    //   }
                    // })}
                    okButtonProps={ { disabled: true } }
                    cancelButtonProps={ { disabled: true } }
                >
                    <p>清除押金:{ item.money }</p>
                    <p>清除月租:{ item.fee }</p>
                </Modal>

            </div>
        );
    }
}

export default connect(
    ({ deposit, app, loading }) => ({ deposit, user: app.user, productId: app.productId, loading })
)(Index);

import React from 'react';
import { Link } from 'dva/router';
import PropTypes from 'prop-types';
import { Form, Modal, Row, Col, Table } from 'antd';
import moment from 'moment';
import { timeToDes } from '../../utils/util';
import { isBoliweiVersion } from '../../components/permissionControl';
import { api as apiPaths } from '../../services/order';
import { tableScrollWidth } from "@/configs/config"

require('./modal.less');


const FormItem = Form.Item;

export const optColumns = [
    {
        title: "时间",
        dataIndex: "time",
        key: "time",
        render: (t, r) => t ? <span style={{ color: `${!r.resultType ? "#FF1414" : ""}` }}>{t}</span> : "---"
    },
    {
        title: "操作/异常",
        dataIndex: "operationOrUnusual",
        key: "operationOrUnusual",
        width: "35%",
        render: (t, r) => t ? <span style={{ color: `${!r.resultType ? "#FF1414" : ""}` }}>{t}</span> : "---"
    },
    {
        title: "对象",
        dataIndex: "cabinetAndDoor",
        key: "cabinetAndDoor",
        width: "30%",
        render: (t, r) => t ? <span style={{ color: `${!r.resultType ? "#FF1414" : ""}` }}>{t}</span> : "---"
    },
    {
        title: "结果",
        dataIndex: "result",
        key: "result",
        render: (t, r) => t ? <span style={{ color: `${!r.resultType ? "#FF1414" : ""}` }}>{t}</span> : "---"
    },
]

class MyModal extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state = {};
    }

    render() {
        const { data = {}, handleCancel, isShowModal, permissions } = this.props;
        const time = data ? timeToDes(data.deviceUseTime) : [0, 0, 0];
        // const isBoliwei = isBoliweiVersion(permissions, apiPaths.query);
        const isBoliwei = true;
        return (
            <Modal
                wrapClassName="orderDetailModel"
                width={900}
                title={'订单详情'}
                visible={isShowModal}
                onCancel={handleCancel}
                cancelText={'关闭'}

            >
                <Row gutter={16}>
                    <Col xs={12} sm={6} md={6} lg={6} >
                        <FormItem label="订单号" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
                            <span>{data.orderNo || '---'}</span>
                        </FormItem>
                    </Col>
                    <Col xs={12} sm={6} md={6} lg={6} >
                        <FormItem label="用户昵称" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
                            <Link to={`/wxList/${data.id}`}><span title="点击跳转到用户详情">{data.userName || '---'}</span></Link>
                        </FormItem>
                    </Col>
                    <Col xs={12} sm={6} md={6} lg={6} >
                        <FormItem label="下单时间" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
                            <span>{data.orderTime ? moment(data.orderTime).format('YYYY-MM-DD HH:mm:ss') : '---'}</span>
                        </FormItem>
                    </Col>
                    <Col xs={12} sm={6} md={6} lg={6} >
                        <FormItem label="订单状态" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
                            <span>{data.orderStatus || '---'}</span>
                        </FormItem>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col xs={12} sm={6} md={6} lg={6}>
                        <FormItem label="租借时间" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
                            <span>{data.rentalTime ? moment(data.orderTime).format('YYYY-MM-DD HH:mm:ss') : '---'}</span>
                        </FormItem>
                    </Col>
                    <Col xs={12} sm={6} md={6} lg={6}>
                        <FormItem label="租借地点" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
                            <Link to={`/batteryStation/${data.sno}`}><span title="点击跳转到充电站详情">{data.leaseLocation || '---'}</span></Link>
                        </FormItem>
                    </Col>
                    <Col xs={12} sm={6} md={6} lg={6}>
                        <FormItem label="电池条码" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
                            <span>{data.barCode || '---'}</span>
                        </FormItem>
                    </Col>
                </Row>
                <Row gutter={16}>
                    {isBoliwei ? [

                        <Col xs={12} sm={6} md={6} lg={6}>
                            <FormItem label="归还地点" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
                                <span>{data.returnPlace || '---'}</span>
                            </FormItem>
                        </Col>,
                        <Col xs={12} sm={6} md={6} lg={6}>
                            <FormItem label="归还时间" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
                                <span>{data.returnTime || '---'}</span>
                            </FormItem>
                        </Col>
                    ] : [
                            <Col xs={12} sm={6} md={6} lg={6}>
                                <FormItem label="设备MAC" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
                                    <span>{data.deviceMac || '---'}</span>
                                </FormItem>
                            </Col>,
                            <Col xs={12} sm={6} md={6} lg={6}>
                                <FormItem label="投放点" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
                                    <span>{data.deviceLaunchArea || '---'}</span>
                                </FormItem>
                            </Col>,
                            <Col xs={12} sm={6} md={6} lg={6}>
                                <FormItem label="收费名称" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
                                    <span>{data.serviceMode || '---'}</span>
                                </FormItem>
                            </Col>,
                            <Col xs={12} sm={6} md={6} lg={6}>
                                <FormItem label="收费详情" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }}>
                                    <span>{data.servicetype || '---'}</span>
                                </FormItem>
                            </Col>
                        ]}
                </Row>

                <Row gutter={16}>

                    <Col span={24} offset={1}>
                        <FormItem label="操作流程" style={{ width: "90%" }}>
                            <Table
                                scroll={tableScrollWidth(optColumns.length)}
                                dataSource={data.orderCommandDtos}
                                columns={optColumns}
                                pagination={false}
                                onRow={record => {
                                    console.log(record);
                                }}
                            />
                        </FormItem>
                    </Col>

                </Row>



            </Modal>
        );
    }
}

MyModal.propTypes = {
    data: PropTypes.object,
    onOk: PropTypes.func,
    handleCancel: PropTypes.func,
};

export default MyModal;

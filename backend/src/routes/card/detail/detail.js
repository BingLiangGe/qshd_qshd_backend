/**
 * 充值卡详情
 */
import React, { Component } from 'react';
import { Form, Col, Row } from 'antd';

const FormItem = Form.Item;

class Detail extends Component {

    render() {
        const { detailData } = this.props;

        return (
            <Row gutter={16}>
                <Col span={8}>
                    <FormItem label="充值卡号" hasFeedback >
                        {detailData ? detailData.cardNum : ''}
                    </FormItem>
                </Col>
                <Col span={8}>
                    <FormItem label="用户昵称" hasFeedback >
                        {detailData ? detailData.userName : ''}
                    </FormItem>
                </Col>
                <Col span={8}>
                    <FormItem label="卡内余额" hasFeedback >
                        {detailData ? detailData.money : ''}
                    </FormItem>
                </Col>
                <Col span={8}>
                    <FormItem label="手机号" hasFeedback >
                        {detailData ? detailData.mobile : ''}
                    </FormItem>
                </Col>
                <Col span={8}>
                    <FormItem label="充值卡状态" hasFeedback >
                        {detailData ? detailData.statusDesc : ''}
                    </FormItem>
                </Col>
                <Col span={8}>
                    <FormItem label="绑定时间" hasFeedback >
                        {detailData ? detailData.bindCardTime : ''}
                    </FormItem>
                </Col>
                <Col span={8}>
                    <FormItem label="是否绑定微信" hasFeedback >
                        {detailData ? detailData.isBindWxDesc : ''}
                    </FormItem>
                </Col>
            </Row>
        );
    }
}

export default Detail;

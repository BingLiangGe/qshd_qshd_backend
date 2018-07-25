/**
 * 押金详情
 */
import React, { Component } from 'react';
import { queryDepositDetail } from '../../services/deposit';
import { isSuccess } from '../../configs/error';
import { connect } from 'dva';
import { Form, Row, Col, Button } from 'antd';

const FormItem = Form.Item;

const formItemLayout = {
    labelCol: {
        span: 6,
    },
    wrapperCol: {
        span: 14,
    },
};

const styles = {
	bv: {
		float: 'right',
		paddingTop: '20px'
	},
	tie: {
		fontSize: '18px',
		paddingLeft: '15px',
		paddingBottom: '10px',
		paddingTop: '20px',
		display: 'inline-block'
	}
};

class Detail extends Component {

    constructor(props, context) {
        super(props, context);
        this.query(props);
        this.state = {
            item: {}
        };
    }

    async query(props) {
        const { params: { id } } = props;
        const res = await queryDepositDetail(id);
        if (isSuccess(res)) {
            this.setState({ item: res.data });
        }
    }

    back() {
        window.history.back();
    }

    render() {
        const { item } = this.state;
        return (
            <div className="content-inner">
                <div>
					<h3 style={styles.tie}>押金详情</h3>
					<div style={styles.bv}>
						<Button onClick={this.back}>返回</Button>
					</div>
				</div>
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
            </div>
        );
    }

}

export default Detail;

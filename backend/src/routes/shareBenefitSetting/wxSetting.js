import React, { Component } from 'react';
import { Form, Card, Row, Col, Input, Button } from 'antd';

const FormItem = Form.Item;
const colProps = {
  xs: 24,
  sm: 8,
  md: 8,
  xl: 4,
};

class WxSetting extends Component {


  componentDidMount() {
    const { setFieldsValue } = this.props.form;
    setFieldsValue({
      wx: 123,
      wxId: 456,
    });
  }

  save = () => {
    const { getFieldsError, validateFields, getFieldsValue } = this.props.form;
    validateFields();
    const errors = getFieldsError();
    for (const k in errors) {
      if (errors[k] && errors[k].length) {
        return;
      }
    }
    const formData = getFieldsValue();
  }

  render() {
    const { getFieldDecorator } = this.props.form;
    const title = (
      <p>
        微信配置
        <span style={{ marginLeft: '20px', color: '#bbb', fontSize: '12px' }}>微信配置是为了绑定微信公众号，用于收款或分润</span>
      </p>
    );
    const extraBtn = (
      <Button onClick={this.save} type="primary" style={{ borderRadius: '4px' }}>
        保存
      </Button>
    );
    return (
      <Card title={title} extra={extraBtn}>
        <Form>
          <Row gutter={32}>
            <Col {...colProps}>
              <FormItem label="微信验证" {...colProps} hasFeedback>
                {getFieldDecorator('wx', {
                  rules: [{
                    required: true,
                    message: '请输入微信验证',
                  }]
                })(<Input />)}
              </FormItem>
            </Col>
            <Col {...colProps}>
              <FormItem label="微信Id" {...colProps} hasFeedback>
                {getFieldDecorator('wxId', {
                  rules: [{
                    required: true,
                    message: '请输入微信Id',
                  }]
                })(<Input />)}
              </FormItem>
            </Col>
            <Col {...colProps}>
              <FormItem label="微信appid" {...colProps} hasFeedback>
                {getFieldDecorator('appid', {
                  rules: [{
                    required: true,
                    message: '请输入微信Id',
                  }]
                })(<Input />)}
              </FormItem>
            </Col>
            <Col {...colProps}>
              <FormItem label="微信appsecret" {...colProps} hasFeedback>
                {getFieldDecorator('appsecret', {
                  rules: [{
                    required: true,
                    message: '请输入微信appsecret',
                  }]
                })(<Input />)}
              </FormItem>
            </Col>
            <Col {...colProps}>
              <FormItem label="关注推送消息" {...colProps} hasFeedback>
                {getFieldDecorator('push', {
                  rules: [{
                    required: true,
                    message: '请输入关注推送消息',
                  }]
                })(<Input />)}
              </FormItem>
            </Col>
            <Col {...colProps}>
              <FormItem label="微信支付商户号" {...colProps} hasFeedback>
                {getFieldDecorator('push', {
                  rules: [{
                    required: true,
                    message: '请输入微信支付商户号',
                  }]
                })(<Input />)}
              </FormItem>
            </Col>
            <Col {...colProps}>
              <FormItem label="微信支付商户key" {...colProps} hasFeedback>
                {getFieldDecorator('key', {
                  rules: [{
                    required: true,
                    message: '请输入微信支付商户key',
                  }]
                })(<Input />)}
              </FormItem>
            </Col>
            <Col {...colProps}>
              <FormItem label="微信支付消息体" {...colProps} hasFeedback>
                {getFieldDecorator('note', {
                  rules: [{
                    required: true,
                    message: '请输入微信支付消息体',
                  }]
                })(<Input />)}
              </FormItem>
            </Col>
          </Row>
        </Form>
      </Card>
    );
  }
}

export default Form.create()(WxSetting);

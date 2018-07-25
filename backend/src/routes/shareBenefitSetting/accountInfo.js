import React, { Component } from 'react';
import { Form, Card, Button, Input, Row, Col } from 'antd';

const FormItem = Form.Item;
const colProps = {
  xs: 12,
  sm: 8,
  md: 8,
  xl: 4
};

class AccountInfo extends Component {
  render() {
    const { getFieldDecorator } = this.props.form;
    const extraBtn = (
      <Button
        style={{ borderRadius: '4px' }}
        type="primary"
      >
        保存
      </Button>
    );
    return (
      <Card title="账号信息" extra={extraBtn}>
        <Form >
          <Row className="settingForm" gutter={32}>
            <Col {...colProps}>
              <FormItem label="用户名">
                nihso
              </FormItem>
            </Col>
            <Col {...colProps}>
              <FormItem label="昵称">
                {
                  getFieldDecorator('userName', {
                    rules: [
                      { require: false }
                    ]
                  })(<Input style={{ width: '70%' }} />)
                }
              </FormItem>
            </Col>
            <Col {...colProps}>
              <FormItem label="手机号">
                13800001111
              </FormItem>
            </Col>
            <Col {...colProps}>
              <FormItem label="登陆密码">
                13800001111
                <Button style={{ borderRadius: '4px', marginLeft: '5px' }} >重置</Button>
              </FormItem>
            </Col>
          </Row>
        </Form>
      </Card>
    );
  }
}

export default Form.create()(AccountInfo);

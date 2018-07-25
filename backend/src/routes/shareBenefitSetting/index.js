import React, { Component } from 'react';
import { Card, Form, Button, Input, TimePicker, Checkbox, Row, Col, Select, message } from 'antd';
import moment from 'moment';
import { update, detail } from '../../services/shareBenefitSetting';
import { isSuccess } from '../../configs/error';

const format = 'HH:mm:ss';
const FormItem = Form.Item;
const CheckboxGroup = Checkbox.Group;
const Option = Select.Option;
const title = (
  <p>
    分润设置
    <span style={{ marginLeft: '20px', color: '#bbb', fontSize: '12px' }}>制定下级人员关于分润规则的修改条件限制</span>
  </p>
);

const week = [
  { name: '周一', value: 1 },
  { name: '周二', value: 2 },
  { name: '周三', value: 3 },
  { name: '周四', value: 4 },
  { name: '周五', value: 5 },
  { name: '周六', value: 6 },
  { name: '周日', value: 7 }
];

const modifyTimes = [
  { name: '每年', value: 1 },
  { name: '每月', value: 2 },
];

class ShareBenefitSetting extends Component {

  async componentDidMount() {
    const { setFieldsValue } = this.props.form;
    const res = await detail({});
    if (isSuccess(res)) {
      setFieldsValue({
        ...res.data,
        periodUnit: res.data.periodUnit || 1,
        startTime: moment(res.data.startTime || '00:00:00', format),
        endTime: moment(res.data.endTime || '00:00:00', format),
      });
    }
  }

  save = async () => {
    const { getFieldsValue, getFieldsError, validateFieldsAndScroll } = this.props.form;
    validateFieldsAndScroll();
    const errors = getFieldsError();
    for (const e in errors) {
      if (errors[e] && !!errors[e].length) {
        return;
      }
    }
    const formData = getFieldsValue();

    const data = {
      ...formData,
      startTime: formData.startTime.format(format),
      endTime: formData.endTime.format(format),
    };
    const res = await update(data);
    if (isSuccess(res)) {
      message.success('修改成功');
    }
  }

  render() {
    const { getFieldDecorator } = this.props.form;
    const extra = (
      <Button
        style={{ borderRadius: '4px' }}
        type="primary"
        onClick={this.save}
      >
        保存
      </Button>
    );
    return (
      <Card noHovering title={title} extra={extra} >
        <Form >
          <Row gutter={32}>
            <Col span={6} style={{ maxHeight: '88px' }} offset={2}>
              <FormItem label="首次账单生成前可修改次数：">
                {getFieldDecorator('beforeBillLimit', {
                  rules: [
                    {
                      required: true,
                      message: '请输入首次账单生成前可修改次数',
                    }
                  ]
                })(<Input />)}
              </FormItem>
            </Col>
            <Col span={6} offset={4}>
              <FormItem label="首次账单生成后可修改次数：">
                {getFieldDecorator('periodLimit', {
                  rules: [
                    {
                      required: true,
                      message: '请输入首次账单生成前可修改次数',
                    }
                  ]
                })(
                  <Input
                    style={{ width: '100%' }}
                    addonBefore={getFieldDecorator('periodUnit', {
                      initialValue: 1,
                      rules: [
                        {
                          required: true,
                          message: '请选择更改频率',
                        }
                      ]
                    })(
                      <Select style={{ minWidth: '60px' }}>
                        {modifyTimes.map(i => (
                          <Option value={i.value}>{i.name}</Option>
                        ))}
                      </Select>
                    )}
                  />
                )}
              </FormItem>
            </Col>
            <Col span={6} style={{ display: 'flex', alignItems: 'center' }} offset={2}>
              <FormItem label="可修改时段：">
                {getFieldDecorator('startTime', {
                  rules: [
                    {
                      required: true,
                      message: '请输入可修改时段开始时间',
                    }
                  ]
                })(
                  <TimePicker format={format} />
                )}
              </FormItem>
              <font>&nbsp;~&nbsp;</font>
              <FormItem label=" " colon={false}>
                {getFieldDecorator('endTime', {
                  rules: [{
                    required: true,
                    message: '请输入可修改时段结束时间'
                  }]
                })(
                  <TimePicker format={format} />
                )}
              </FormItem>
            </Col>
            <Col span={6} offset={4}>
              <FormItem label="可修改日期：">
                {getFieldDecorator('weekdayList', {
                  rules: [
                    {
                      required: true,
                      message: '请输入可修改时段结束时间',
                    }
                  ]
                })(
                  <CheckboxGroup>
                    {week.map(i => <Checkbox value={i.value}>{i.name}</Checkbox>)}
                  </CheckboxGroup>
                )}
              </FormItem>
            </Col>
          </Row>
        </Form>
      </Card>
    );
  }
}

export default Form.create()(ShareBenefitSetting);

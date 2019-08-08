import React from 'react';
import PropTypes from 'prop-types';
import { Form, Input, Radio, Modal } from 'antd';

const FormItem = Form.Item;

const formItemLayout = {
    labelCol: {
        span: 6,
    },
    wrapperCol: {
        span: 14,
    },
};

const modal = ({
    item = {},
    onOk,
    form: {
        getFieldDecorator,
        validateFields,
        getFieldsValue,
    },
    ...modalProps
}) => {
    const handleOk = () => {
        validateFields((errors) => {
            if (errors) {
                return;
            }
            const data = {
                ...getFieldsValue()
            };
            onOk(data);
        });
    };

    const modalOpts = {
        ...modalProps,
        onOk: handleOk,
    };
    console.log(item.status)

    return (
        <Modal {...modalOpts}>
            <Form layout="horizontal">
                <FormItem label="配置Key" hasFeedback {...formItemLayout}>
                    {getFieldDecorator('configKey', {
                        initialValue: item.configKey,
                        rules: [
                            {
                                required: true,
                                message: '请输入配置Key!',
                            },
                        ],
                    })(<Input />)}
                </FormItem>
                <FormItem label="配置值" hasFeedback {...formItemLayout}>
                    {getFieldDecorator('configValue', {
                        initialValue: item.configValue,
                        rules: [
                            {
                                required: true,
                            },
                        ],
                    })(<Input />)}
                </FormItem>
                <FormItem label="说明" hasFeedback {...formItemLayout}>
                    {getFieldDecorator('remark', {
                        initialValue: item.remark,
                        rules: [
                            {
                                required: true,
                            },
                        ],
                    })(<Input />)}
                </FormItem>
                <FormItem label="状态" hasFeedback {...formItemLayout}>
                    {getFieldDecorator('status', {
                        initialValue: item.status,
                        rules: [
                            {
                                required: true,
                            },
                        ],
                    })(
                        <Radio.Group>
                            <Radio value={1}>启用</Radio>
                            <Radio value={0}>禁用</Radio>
                        </Radio.Group>
                    )}
                </FormItem>
            </Form>
        </Modal>
    );
};

modal.propTypes = {
    form: PropTypes.object.isRequired,
    type: PropTypes.string,
    item: PropTypes.object,
    onOk: PropTypes.func,
};

export default Form.create()(modal);

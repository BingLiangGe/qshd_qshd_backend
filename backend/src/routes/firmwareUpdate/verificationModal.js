import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Modal, Form, Input, Button, Tooltip, Icon } from "antd"


const formItemLayout = {
    labelCol: {
        span: 6,
    },
    wrapperCol: {
        span: 14,
    },
    style: {
        marginBottom: '0'
    }
};

@Form.create()
class componentName extends Component {
    constructor(props) {
        super(props)
        this.state = {
            visible: false,
        }

    }

    handleSubmit = e => {
        const { form: { validateFields }, dispatch, verificationVisible } = this.props;
        validateFields((err, values) => {
            console.log({...values, otaPackageId: verificationVisible.id});
            if (err) { return; }
            // dispatch({
            //     type: "firmwareUpdate/verificationStart",
            //     payload: values
            // })
        });
    }

    handleCancel = () => {
        const { dispatch } = this.props
        dispatch({
            type: "firmwareUpdate/set",
            payload: {
                verificationVisible: false
            }
        })
    }

    render() {
        const { verificationVisible, loading, form: { getFieldDecorator } } = this.props
        const loadingShow = loading.effects["firmwareUpdate/verificationStart"]

        return (
            <div>
                <Modal
                    title={'验证固件'}
                    visible={verificationVisible}
                    onOk={this.handleSubmit}
                    // confirmLoading={loadingShow}
                    onCancel={() => { this.handleCancel(); }}
                    footer={[
                        <Button key="back" disabled={loadingShow} onClick={() => { this.handleCancel(); }}>取消</Button>,
                        <Button key="submit" type="primary" loading={loadingShow} onClick={this.handleSubmit}>
                            {loadingShow ? "验证中" : "验证"}
                        </Button>,
                    ]}
                >
                    <Form {...formItemLayout} layout="horizontal">
                        <Form.Item
                            labelCol={{ span: 8 }}
                            wrapperCol={{ span: 14 }}
                            label={(
                                <span>
                                    设备 MAC 地址&nbsp;
                                <Tooltip title="为了确保固件批量升级后设备能正常工作，请在批量升级前选择单台设备进行验证测试，防止将错误的固件升级到大量设备造成损失">
                                    <Icon type="question-circle-o" />
                                </Tooltip>
                                </span>
                            )}
                        >
                            {getFieldDecorator('cabinetMac', {
                                rules: [{ required: true, message: '请输入设备 MAC 地址', whitespace: true }],
                            })(
                                <Input onPressEnter={this.handleSubmit} disabled={loadingShow} />
                            )}
                        </Form.Item>
                    </Form>
                </Modal>
            </div>
        )
    }
}

componentName.propTypes = {

}

export default componentName
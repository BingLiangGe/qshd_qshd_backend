import React from 'react';
import PropTypes from 'prop-types';
import { Form, Input, Modal, Tooltip, Icon, Select, Upload, Button, message, } from 'antd';
import { connect } from 'dva';
import AutoUpload from "../../components/autoUpload";



const FormItem = Form.Item;

const styles = {
    input: {
        marginBottom: '0'
    }
};

const formItemLayout = {
    labelCol: {
        span: 6,
    },
    wrapperCol: {
        span: 14,
    },
    style: styles.input
};

@Form.create()
class MyModal extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            name: '',
            error: '',
            fileList: null
        }
    }

    change = e => {
        const { list, data } = this.props;
        const state = {
            name: e.target.value
        };
        state.error = list.find(t => t.name === state.name && t.id !== data.id) ? '产品品类已存在' : null;
        state.error = !state.error && !state.name ? '请输入产品品类' : state.error;
        state.error = !state.error && !/^[\u4e00-\u9fa5a-zA-Z0-9]{1,30}$/.test(state.name) ? '最多输入30个字符，只能输入中文、数字或英文字母' : state.error;
        this.setState(state);
    }

    handleSubmit = e => {
        const { form: { validateFields }, form: { setFields } } = this.props;
        validateFields((err, values) => {
            let errFlag = ""
            if (err) { errFlag = true }
            let checksum = values.checksum
            const reg = /^[0-9a-zA-Z]+$/
            if (checksum && (checksum.length < 20 || checksum.length > 100)) {
                errFlag = "校验码位数只能在20-100位之间"
            }
            if (!reg.test(checksum)) {
                errFlag = "校验码只能是数字或者英文"
            }
            if (errFlag) {
                if (typeof errFlag === "string") {
                    setFields({
                        checksum: {
                            value: String(checksum),
                            errors: [new Error(errFlag)]
                        }
                    })
                }
                return
            }

            this.requestMsg(values)
            // dispatch({
            //     type: 'firmwareUpdate/create',
            //     payload: { ...values }
            // });
        });
    }

    normFile = (e) => {
        if (Array.isArray(e)) {
            return e;
        }
        return e && e.fileList;
    }

    changeFile = file => {
        const { setFieldsValue } = this.props.form
        this.setState({
            fileList: file
        })
        setFieldsValue({ file })
    }

    clearFile = () => {
        const { setFieldsValue } = this.props.form
        this.setState({
            fileList: null
        })
        setFieldsValue({ file: undefined })
    }

    requestMsg = (values) => {
        const { dispatch } = this.props
        dispatch({
            type: "firmwareUpdate/precheck",
            payload: values
        })
    }

    render() {
        const { name, error } = this.state;
        const { data, handleCancel, form: { getFieldDecorator, setFieldsValue }, loading } = this.props;
        const visible = data && !data.id;
        const loadingShow = loading.effects["firmwareUpdate/create"] || loading.effects["firmwareUpdate/precheck"]
        return (
            <Modal
                title={'新增固件'}
                visible={visible}
                maskClosable={false}
                onOk={this.handleSubmit}
                // confirmLoading={loadingShow}
                onCancel={() => { this.setState({ name: '', error: '' }); handleCancel(); }}
                footer={[
                    <Button key="back" disabled={loadingShow} onClick={() => { this.setState({ name: '', error: '' }); handleCancel(); }}>取消</Button>,
                    <Button key="submit" type="primary" loading={loadingShow} onClick={this.handleSubmit}>
                        {loadingShow ? "提交中" : "提交"}
                    </Button>,
                ]}
            >
                <Form {...formItemLayout} layout="horizontal">
                    <Form.Item
                        labelCol={{ span: 5 }}
                        wrapperCol={{ span: 19 }}
                        label="固件文件"
                        disabled={true}
                    >
                        <div className="dropbox">
                            {getFieldDecorator('file', {
                                rules: [{ required: true, message: '请选择固件文件' }],
                                valuePropName: 'fileList',
                                getValueFromEvent: this.normFile,
                            })(
                                <AutoUpload changeFile={this.changeFile} clearFile={this.clearFile} loadingShow={loadingShow} />
                            )}
                        </div>
                    </Form.Item>
                    <Form.Item
                        labelCol={{ span: 5 }}
                        wrapperCol={{ span: 19 }}
                        label={(
                            <span>
                                版本名称&nbsp;
                                {/* <Tooltip title="What do you want others to call you?">
                                    <Icon type="question-circle-o" />
                                </Tooltip> */}
                            </span>
                        )}
                    >
                        {getFieldDecorator('name', {
                            rules: [{ required: true, message: '请输入版本名称', whitespace: true }],
                        })(
                            <Input onPressEnter={this.handleSubmit} disabled={loadingShow} />
                        )}
                    </Form.Item>
                    <Form.Item
                        labelCol={{ span: 5 }}
                        wrapperCol={{ span: 19 }}
                        label={(
                            <span>
                                版本号&nbsp;
                                {/* <Tooltip title="What do you want others to call you?">
                                    <Icon type="question-circle-o" />
                                </Tooltip> */}
                            </span>
                        )}
                    >
                        {getFieldDecorator('version', {
                            rules: [
                                { required: true, message: '请输入版本号, 长度最大60位', whitespace: true, max: 60 },
                                {
                                    validator: (rule, value, callback) => {
                                        let newVal = value.replace(/[^\-\_0-9a-zA-Z]/ig, "")
                                        setFieldsValue({
                                            version: String(newVal)
                                        })
                                        callback()
                                    }
                                }
                            ],
                        })(
                            <Input onPressEnter={this.handleSubmit} disabled={loadingShow} />
                        )}
                    </Form.Item>
                    {/* <Form.Item
                        labelCol={{ span: 5 }}
                        wrapperCol={{ span: 19 }}
                        label={(
                            <span>
                                硬件版本号&nbsp; */}
                    {/* <Tooltip title="What do you want others to call you?">
                                    <Icon type="question-circle-o" />
                                </Tooltip> */}
                    {/* </span>
                        )}
                    >
                        {getFieldDecorator('hwVersion', {
                            rules: [{ required: true, message: '请输入硬件版本号', whitespace: true }],
                        })(
                            <Input onPressEnter={this.handleSubmit} disabled={loadingShow} />
                        )}
                    </Form.Item> */}
                    <Form.Item
                        labelCol={{ span: 5 }}
                        wrapperCol={{ span: 19 }}
                        label={(
                            <span>
                                备注&nbsp;
                                {/* <Tooltip title="What do you want others to call you?">
                                    <Icon type="question-circle-o" />
                                </Tooltip> */}
                            </span>
                        )}
                    >
                        {getFieldDecorator('comment', {
                            rules: [{ required: true, message: '请输入本次的备注信息', whitespace: true }],
                        })(
                            <Input onPressEnter={this.handleSubmit} disabled={loadingShow} />
                        )}
                    </Form.Item>
                    <Form.Item
                        labelCol={{ span: 5 }}
                        wrapperCol={{ span: 19 }}
                        label={(
                            <span>
                                固件类型&nbsp;
                                {/* <Tooltip title="What do you want others to call you?">
                                    <Icon type="question-circle-o" />
                                </Tooltip> */}
                            </span>
                        )}
                    >
                        {getFieldDecorator('type', {
                            rules: [{ required: true, message: '请选择固件类型', whitespace: true }],
                        })(
                            <Select disabled={loadingShow}>
                                <Option value="0">柜子apk</Option>
                                <Option value="1">单元仓固件</Option>
                                <Option value="2">消防固件</Option>
                                <Option value="3">系统固件</Option>
                                <Option value="4">水泵固件</Option>
                                <Option value="5">二代电池2G模块</Option>
                                <Option value="6">二代电池BMS</Option>
                            </Select>
                        )}
                    </Form.Item>
                    <Form.Item
                        labelCol={{ span: 5 }}
                        wrapperCol={{ span: 19 }}
                        label={(
                            <span>
                                校验码&nbsp;
                                {/* <Tooltip title="What do you want others to call you?">
                                    <Icon type="question-circle-o" />
                                </Tooltip> */}
                            </span>
                        )}
                    >
                        {getFieldDecorator('checksum', {
                            rules: [
                                { required: true, message: '请输入校验码', whitespace: true }
                            ],
                        })(
                            <Input onPressEnter={this.handleSubmit} disabled={loadingShow} />
                        )}
                    </Form.Item>
                </Form>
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

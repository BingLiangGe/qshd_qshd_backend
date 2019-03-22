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
        const { form: { validateFields }, dispatch } = this.props;
        validateFields((err, values) => {
            console.log(values);
            if (err) { return; }

            dispatch({
                type: 'firmwareUpdate/create',
                payload: { ...values }
            });
        });
    }

    normFile = (e) => {
        console.log('Upload event:', e);
        if (Array.isArray(e)) {
            return e;
        }
        return e && e.fileList;
    }

    changeFile = file => {
        const { setFieldsValue } = this.props.form
        console.log(file)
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

    requestMsg = () => {
        axios.post(APIV1 + '/company/company/detail', {
            appKey,
            data: {
            },
            version: getVersion(APIV1 + '/device/cabinet/agentCabinetList')
        }).then((res) => {
            console.dir(res)
            if (res.data.code == 200) {
                this.setState({
                    moneytotal: res.data.data.userDepositcount + "/" + res.data.data.depositUserNum,
                    balance: res.data.data.balance,
                    moneyfrozen: res.data.data.moneyfrozen,
                })
            } else {
                message.error(res.data.message)
            }
        })
    }

    render() {
        const { name, error } = this.state;
        const { data, handleCancel, form: { getFieldDecorator } } = this.props;
        const visible = data && !data.id;

        return (
            <Modal
                title={'新增固件'}
                visible={visible}
                onOk={this.handleSubmit}
                onCancel={() => { this.setState({ name: '', error: '' }); handleCancel(); }}
            >
                {/* <Form layout="horizontal">
					<FormItem label="产品品类" hasFeedback {...formItemLayout} required help={error} validateStatus={error ? 'error' : null}>
						<Input style={styles.input} onChange={this.change} value={name} />
					</FormItem>
                </Form> */}
                <Form {...formItemLayout} layout="horizontal">
                    <Form.Item
                        labelCol={{ span: 5 }}
                        wrapperCol={{ span: 19 }}
                        label="固件文件"
                    >
                        <div className="dropbox">
                            {getFieldDecorator('file', {
                                rules: [{ required: true, message: '请选择固件文件' }],
                                valuePropName: 'fileList',
                                getValueFromEvent: this.normFile,
                            })(
                                <AutoUpload changeFile={this.changeFile} clearFile={this.clearFile} />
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
                            <Input onPressEnter={this.handleSubmit} />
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
                            rules: [{ required: true, message: '请输入版本号', whitespace: true }],
                        })(
                            <Input onPressEnter={this.handleSubmit} />
                        )}
                    </Form.Item>
                    <Form.Item
                        labelCol={{ span: 5 }}
                        wrapperCol={{ span: 19 }}
                        label={(
                            <span>
                                硬件版本号&nbsp;
                                {/* <Tooltip title="What do you want others to call you?">
                                    <Icon type="question-circle-o" />
                                </Tooltip> */}
                            </span>
                        )}
                    >
                        {getFieldDecorator('hwVersion', {
                            rules: [{ required: true, message: '请输入硬件版本号', whitespace: true }],
                        })(
                            <Input onPressEnter={this.handleSubmit} />
                        )}
                    </Form.Item>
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
                            <Input onPressEnter={this.handleSubmit} />
                        )}
                    </Form.Item>
                    <Form.Item
                        labelCol={{ span: 5 }}
                        wrapperCol={{ span: 19 }}
                        label={(
                            <span>
                                版本类型&nbsp;
                                {/* <Tooltip title="What do you want others to call you?">
                                    <Icon type="question-circle-o" />
                                </Tooltip> */}
                            </span>
                        )}
                    >
                        {getFieldDecorator('type', {
                            rules: [{ required: true, message: '请选择版本类型', whitespace: true }],
                        })(
                            <Select>
                                <Option value="0">柜子固件</Option>
                                <Option value="1">单元仓固件</Option>
                            </Select>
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

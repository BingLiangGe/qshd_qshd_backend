/**
 * create time: 10/1/2019
 * author: Peng
 */

import React, { Component } from 'react';
import { Modal, Form, DatePicker, TimePicker, Button, Select, Input, message } from 'antd';
// import message from '../routes/message';
const FormItem = Form.Item;
const { TextArea } = Input;
import moment from 'moment';

const styles = {
    marginBottom: {
        height: "70px",
        overflow: "hidden",
        margin: 0,
    },
    input: {
        marginBottom: '10px',
    },
    fl: {
        float: "left",
    },
    countsSpan: {
        position: "absolute",
        bottom: "0",
        right: "5px",
        color: "#999",
    },
}
const formItemLayout = {
    style: styles.input
};

let code = '';
let lastTime,
    nextTime,
    lastCode,
    nextCode;

class Sample extends Component {
    constructor(props) {
        super(props);
        this.state = {
            keyWord: [
            ],//输入数据
            visible: false,
            inputCounts: 0,//内容输入个数
        }
    }

    componentWillReceiveProps(nextProps) {
        const { barCode } = nextProps
        const { keyWord } = this.state
        if (keyWord.length && barCode && JSON.stringify(barCode) !== "{}") {
            const index = keyWord.findIndex(_ => {
                return _.value === barCode.value
            })
            keyWord[index].status = barCode.status
            keyWord[index].failDesc = barCode.failDesc
            this.setState({ keyWord });
        }
    }

    componentDidUpdate(prevProps, prevState) {
        if (this.state.keyWord.length !== prevState.keyWord.length) {
            var timer = setTimeout(() => {
                this._barCodeBox.scrollTop = this._barCodeBox.scrollHeight
            }, 1)
        }
    }

    enterPress = ({ keyWord, index, cb }) => {
        if (!code && !keyWord[index].value.replace(/(^\s*)|(\s*$)/g, "")) {
            message.warning("未输入任何信息")
            return
        }
        if (keyWord.find((_, idx) => {
            if ((_.value === code) && code) {
                return true
            }
            if (!code) {
                return idx !== parseInt(index) && _.value === keyWord[index].value
            }
        })) {
            message.warning("当前输入框已存在相同条码的电池", 5)
            return
        }
        let manualInput = false
        if (!code && keyWord[index] && keyWord[index].value) {
            code = keyWord[index].value
            manualInput = true
        }

        code && cb({ code, manualInput });
        code = '';
    }

    showModal = () => {
        const { ctrlType, record } = this.props
        if (ctrlType === 2) {
            this.props.form.setFieldsValue({
                startTime: moment(record.releaseTime),
                endTime: moment(record.endTime),
                noticeTitle: record.title,
                noticeContent: record.noticeDetail,
            })
            this.setState({ inputCounts: record.noticeDetail.length })
        }
        this.setState({
            visible: true,
        });
    }

    handleCancel = () => {
        const { dispatch } = this.props
        this.setState({ visible: false });
        dispatch({
            type: "batteryList/query",
            payload: {}
        })
    }

    handleClear = () => {
        this.setState({
            keyWord: []
        })
    }

    handleSubmit = (e) => {

        e.preventDefault();
        const { dispatch, ctrlType } = this.props
        this.props.form.validateFields((err, fieldsValue) => {
            console.log(err)
            if (err) {
                return;
            }
            const startTime = fieldsValue.startTime.format('YYYY-MM-DD HH:mm:ss')
            const endTime = fieldsValue.endTime.format('YYYY-MM-DD HH:mm:ss')
            const noticeTitle = fieldsValue.noticeTitle
            const noticeContent = fieldsValue.noticeContent
            const startC = moment(startTime).valueOf()
            const endC = moment(endTime).valueOf()
            console.log(startTime, endTime, noticeTitle, noticeContent)
            if (startC >= endC) {
                message.warning("结束时间必须大于开始时间")
                return
            }
            console.log(ctrlType)
            new Promise((resolve, reject) => {
                ctrlType === 1 ? dispatch({
                    type: "miniAppAannouncement/addNotice",
                    payload: {
                        releaseTime: startTime,
                        endTime,
                        title: noticeTitle,
                        noticeDetail: noticeContent
                    },
                    resolve
                }) :
                    dispatch({
                        type: "miniAppAannouncement/editNotice",
                        payload: {
                            id: this.props.record.id,
                            releaseTime: startTime,
                            endTime,
                            title: noticeTitle,
                            noticeDetail: noticeContent
                        },
                        resolve
                    })
            }).then(() => {
                this.setState({ visible: false });
            })
        });
    }

    handleConfirmNoticeTitle = (rule, value, callback) => {
        if (!value) {
            callback()
            return
        }
        const val = value.replace(/(^\s*)|(\s*$)/g, "");
        if (val.length > 12) {
            callback("标题长度最长12位!")
            this.props.form.setFieldsValue({ noticeTitle: val.substr(0, 12) })
        }
        callback()
    }

    handleConfirmNoticeContent = (rule, value, callback) => {
        if (!value) {
            callback()
            return
        }
        let val = value.replace(/(^\s*)|(\s*$)/g, "");
        if (val.length > 200) {
            val = val.substr(0, 200)
        }
        this.props.form.setFieldsValue({ "noticeContent": val })
        this.setState({ inputCounts: val.length })
        callback()
    }

    render() {
        let { inputCounts, visible } = this.state
        const { ctrlType, loading } = this.props
        const { getFieldDecorator } = this.props.form;
        const titleName = ctrlType === 2 ? "编辑公告" : "添加公告"
        const config = {
            rules: [{ type: 'object', required: true, message: '请选择时间!' }],
        };
        const formItemLayout = {
            labelCol: {
                xs: { span: 24 },
                sm: { span: 8 },
            },
            wrapperCol: {
                xs: { span: 26 },
                sm: { span: 12 },
            },
        };
        return (
            <div>
                {
                    ctrlType === 1 ?
                        <Button type="primary" onClick={this.showModal}>{titleName}</Button> :
                        <a onClick={this.showModal}>编辑</a>
                }

                <Modal
                    width="600"
                    maskClosable={true}
                    keyboard={false}
                    visible={visible}
                    title={`${titleName}`}
                    onOk={this.handleSubmit}
                    onCancel={this.handleCancel}
                    footer={[
                        <Button type="primary" onClick={this.handleSubmit} loading={loading.effects['miniAppAannouncement/addNotice']}>提交</Button>
                        // <Button key="submit" type="primary" loading={loading} onClick={this.handleOk}>提交</Button>
                    ]}
                >
                    <div>
                        <Form onSubmit={this.handleSubmit}>

                            <Form.Item
                                {...formItemLayout}
                                label="开始时间"
                            >
                                {getFieldDecorator('startTime', config)(
                                    <DatePicker showTime format="YYYY-MM-DD HH:mm:ss" style={{ width: "100%" }} />
                                )}
                            </Form.Item>
                            <Form.Item
                                {...formItemLayout}
                                label="结束时间"
                            >
                                {getFieldDecorator('endTime', config)(
                                    <DatePicker showTime format="YYYY-MM-DD HH:mm:ss" style={{ width: "100%" }} />
                                )}
                            </Form.Item>
                            {/* <Form.Item
                                {...formItemLayout}
                                label="公告权限"
                            >
                                {getFieldDecorator('jurisdiction', {
                                    rules: [{ required: true, message: '请选择权限!' }],
                                })(
                                    <Select
                                        placeholder="请选择权限"
                                    // onChange={this.handleSelectChange}
                                    >
                                        <Option value="male">仅发消息</Option>
                                        <Option value="female">首页显示</Option>
                                    </Select>
                                )}
                            </Form.Item> */}
                            <Form.Item
                                {...formItemLayout}
                                label="公告标题"
                            >
                                {getFieldDecorator('noticeTitle', {
                                    rules: [
                                        { required: true, message: '请输入公告标题!', whitespace: true },
                                        { validator: this.handleConfirmNoticeTitle }
                                    ],
                                })(
                                    <Input placeholder="请输入公告标题" />
                                )}
                            </Form.Item>
                            <Form.Item
                                {...formItemLayout}
                                label="公告内容"
                            >
                                {getFieldDecorator('noticeContent', {
                                    rules: [
                                        { required: true, message: '请输入公告标题!', whitespace: true },
                                        { validator: this.handleConfirmNoticeContent }
                                    ],
                                })(
                                    <TextArea autosize={{ minRows: 4 }} style={{ paddingBottom: "25px" }} placeholder="请输入公告内容" />
                                )}
                                <span style={styles.countsSpan}>{inputCounts}/200</span>
                            </Form.Item>

                            {/* <Form.Item
                                wrapperCol={{
                                    xs: { span: 24, offset: 0 },
                                    sm: { span: 16, offset: 8 },
                                }}
                            >
                                <Button type="primary" htmlType="submit">Submit</Button>
                            </Form.Item> */}
                        </Form>
                    </div>
                </Modal >
            </div>

        )
    }
}

export default Form.create()(Sample);
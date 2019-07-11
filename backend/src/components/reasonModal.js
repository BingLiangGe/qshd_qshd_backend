
/**
 * 原因弹窗
 */
import React, { Component } from 'react';
import { Table, Button, Form, Modal, Input, Spin, Popconfirm, Radio, Row, Col, message } from 'antd';

const FormItem = Form.Item;
const TextArea = Input.TextArea;
const RadioGroup = Radio.Group;

const sty = {
    fullWidth: {
        width: "100%",
    },
    textArea: {
        resize: 'none',
    },
    radioStyle: {
        display: 'block',
        height: '30px',
        lineHeight: '30px',
    },
    radioInput: {
        display: "flex",
        alignItems: "middle",
    },
    countsSpan: {
        textAlign: "right",
    },
}

@Form.create()
class ReasonModal extends Component {
    constructor(props) {
        super(props)
        this.state = {
            reasonContent: "",
            stationSelectValue: "",
            stationValue: "",
            inputCounts: 0,//使用说明内容输入个数
        }
    }

    ok = () => {
        const { dispatch, form: { validateFieldsAndScroll }, reasonMsg, modalHandleOk, otherCounts } = this.props;
        const { stationSelectValue, stationValue, ctrlType } = this.state
        if (stationSelectValue === "") {
            message.warning(`未选择任何原因`)
            return
        }
        if (stationSelectValue === reasonMsg.length + 1) {
            if (!stationValue) {
                message.warning("未输入任何内容")
                return
            } else {
                validateFieldsAndScroll((err, values) => {
                    if (err) {
                        message.warning(`最多只能输入${otherCounts || 200}个字`)
                        return;
                    }
                    modalHandleOk(stationValue)
                    this.setState({ reasonContent: values.reason })
                });
            }
        } else {
            modalHandleOk(stationValue)
        }


    }

    onChangeRefund = (e) => {
        const { reasonMsg } = this.props
        const tar = e.target.value
        this.setState({
            stationSelectValue: tar,
            stationValue: reasonMsg[tar],
        });
    }

    textAreaChange = (rule, value, callback) => {
        const { otherCounts } = this.props
        if (!value) {
            callback()
            return
        }
        let val = value.replace(/(^\s*)|(\s*$)/g, "");
        if (val.length > (otherCounts || 200)) {
            val = val.substr(0, (otherCounts || 200))
        }
        this.props.form.setFieldsValue({ [rule.field]: val })
        this.setState({ inputCounts: val.length, stationValue: val })
        callback()
    }

    render() {
        const { reasonMsg, refundVisible, modalTitle, inputErrorMessage, loadingModal, form: { getFieldDecorator }, cancel, HeaderContent, otherCounts } = this.props
        const { stationSelectValue, reasonContent, inputCounts } = this.state
        return (
            <div>
                {
                    loadingModal
                        ? <div style={{ position: "fixed", top: "0", left: "0", width: "100%", height: "100%", zIndex: "999999999999999" }}>
                            <Spin tip="请求中..." style={{ position: "fixed", top: "50%", left: "50%", zIndex: "9999999999999999" }}
                                spinning={loadingModal}
                                size="large" className="map_loading_icon"></Spin>
                        </div>
                        : null
                }
                {
                    refundVisible ?
                        <Modal
                            title={modalTitle}
                            visible={refundVisible}
                            onCancel={cancel}
                            onOk={this.ok}
                            maskClosable={false}
                            footer={[
                                <Button key="back" onClick={cancel}>取消</Button>,
                                <Button key="submit" type="primary" onClick={this.ok} loading={loadingModal}>确定</Button>,
                            ]}
                        >
                            <div style={sty.fullWidth}>
                                {
                                    HeaderContent || null
                                }
                                <RadioGroup onChange={this.onChangeRefund} value={stationSelectValue} style={sty.fullWidth}>
                                    {
                                        reasonMsg.map((item, index) => {
                                            return <Radio style={sty.radioStyle} value={index}>{item}</Radio>
                                        })
                                    }
                                    <Radio style={sty.radioStyle} value={reasonMsg.length + 1} >
                                        <span>其它: </span>
                                        <Row>
                                            {stationSelectValue === reasonMsg.length + 1 ?
                                                <Col>
                                                    <Form style={{ flex: '0 0 100%' }}>
                                                        <Form.Item
                                                            label=""
                                                        >
                                                            {getFieldDecorator('reason', {
                                                                initialValue: reasonContent || "",
                                                                rules: [
                                                                    { required: true, message: inputErrorMessage, whitespace: true },
                                                                    { validator: this.textAreaChange }
                                                                ],
                                                            })(
                                                                <TextArea
                                                                    disabled={loadingModal}
                                                                    autosize={{ minRows: 4 }}
                                                                    style={sty.textArea}
                                                                    placeholder="请输入其它原因"
                                                                />
                                                            )}
                                                            <p style={sty.countsSpan}>{inputCounts}/{otherCounts || 200}</p>
                                                        </Form.Item>
                                                        {/* <FormItem label="">
                                                            {getFieldDecorator('reason', {
                                                                initialValue: reasonContent || "",
                                                                rules: [
                                                                    { required: true, message: inputErrorMessage, whitespace: true },
                                                                    { validator: this.textAreaChange }

                                                                ]
                                                            })(
                                                                <div>
                                                                    <TextArea
                                                                        style={sty.textArea}
                                                                        rows={4}
                                                                        max={5}
                                                                    // onChange={this.textAreaChange}
                                                                    />
                                                                </div>
                                                            )}
                                                        </FormItem> */}
                                                    </Form>
                                                </Col>
                                                : null}
                                        </Row>

                                    </Radio>
                                </RadioGroup>
                            </div>
                        </Modal>
                        : null
                }
            </div>
        )
    }

}

export default ReasonModal;
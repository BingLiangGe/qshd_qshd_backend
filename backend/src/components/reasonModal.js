
/**
 * 原因弹窗
 */
import React, { Component } from 'react';
import { Table, Button, Form, Modal, Input, Spin, Popconfirm, Radio, Row, Col, message, Checkbox } from 'antd';
import { styles } from './Layout';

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
        const { dispatch, form: { validateFieldsAndScroll, getFieldsValue }, reasonMsg, modalHandleOk, otherCounts } = this.props;
        const { stationSelectValue, stationValue, ctrlType } = this.state
        const { reason } = getFieldsValue()
        if (!stationSelectValue.length && !reason.length) {
            message.warning(`未选择或输入任何内容`)
            return
        }
        if (reason.length) {
            validateFieldsAndScroll((err, values) => {
                if (err) {
                    message.warning(`最多只能输入${otherCounts || 200}个字`)
                    return;
                }
                this.setState({ reasonContent: values.reason })
            });
        }
        const newStr = stationSelectValue.toString()
        modalHandleOk(newStr ? (reason.length ? (newStr + "," + reason) : newStr) : reason)
    }

    onChangeCheckbox = (val) => {
        this.setState({
            stationSelectValue: val,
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
        const { reasonContent, inputCounts, stationValue } = this.state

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
                                <Checkbox.Group
                                    style={{ width: '100%' }}
                                    onChange={this.onChangeCheckbox}
                                >
                                    <Row>
                                        {
                                            reasonMsg.map((item, index) => {
                                                if (typeof item === "object") {
                                                    let itemArr = []
                                                    for (let r in item) {
                                                        itemArr.push(<Col span={24}><b>{r}</b></Col>)
                                                        itemArr.push(<Col span={24} style={{ height: "10px" }}></Col>)
                                                        item[r].forEach((Ritem, Rindex) => {
                                                            itemArr.push(
                                                                <Col style={sty.radioStyle} span={12} title={Ritem}>
                                                                    <Checkbox value={Ritem}>{Ritem.length > 15 ? (Ritem.substr(0, 15) + "...") : Ritem}</Checkbox>
                                                                </Col>
                                                            )
                                                            if (Rindex === (item[r].length - 1) && (Rindex % 2 === 0)) {
                                                                itemArr.push(<Col span={24} style={{ height: "10px" }}></Col>)
                                                            }
                                                        })

                                                    }
                                                    return itemArr
                                                } else if (typeof item === "string") {
                                                    return (
                                                        <Col style={sty.radioStyle} span={12}>
                                                            <Checkbox value={item}>{item}</Checkbox>
                                                        </Col>
                                                    )
                                                }
                                            })
                                        }
                                    </Row>
                                    <Row>
                                        <Col>
                                            <Form style={{ flex: '0 0 100%' }}>
                                                <Form.Item
                                                    label=""
                                                >
                                                    {getFieldDecorator('reason', {
                                                        initialValue: reasonContent || "",
                                                        rules: [
                                                            { message: inputErrorMessage, whitespace: true },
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
                                    </Row>
                                </Checkbox.Group>
                            </div>
                        </Modal>
                        : null
                }
            </div>
        )
    }

}

export default ReasonModal;
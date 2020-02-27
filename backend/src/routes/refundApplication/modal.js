import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Modal, Form, Input, Select, Button, Radio, Row, Col } from "antd"
import moment from "moment"
import RemarksValidator from "@/components/remarksValidator"
import UploadImage from "@/components/UploadImage"
import { api } from '@/services/refundApplication'
import ViewImages from "../../components/ViewImages"

const RadioGroup = Radio.Group
const FormItem = Form.Item
const Option = Select.Option
const formItemLayout = {
    labelCol: { span: 6 },
    wrapperCol: { span: 14 }
}

const styles = {
    inputCss: {
        width: "100%"
    },
    tipsTitle: {
        color: "#C70000",
        fontSize: "0.9em"
    }
}


@Form.create()
class CustomModal extends Component {
    constructor(props) {
        super(props)
        this.state = {
            fileList: [] //图片列表
        }
    }

    componentDidMount() {
        // const { currentItem, form: { setFieldsValue } } = this.props
        // const { depositCompanyOrderNos, pageType, readonly, status, auditReason } = currentItem
        // if (pageType === 1) {
        //     setFieldsValue({
        //         orderNos: currentItem.orderNos,
        //         depositComapanyOrderNos: currentItem.depositComapanyOrderNos,
        //         depositOrderNos: currentItem.depositOrderNos,
        //         money: String(currentItem.money || "0"),
        //         remainderDay: String(currentItem.remainderDay || "0"), // 添加的天数
        //         // refundReason: currentItem.lossRemake,
        //         remainderCompanyMoney: String(currentItem.remainderCompanyMoney || 0)
        //     })
        // } else if (pageType === 2) {
        //     let obj = {
        //         // userNickname: depositCompanyOrderNos ? currentItem.companyName : currentItem.userNickname,
        //         finalRefundFee: String(currentItem.finalRefundFee || 0),
        //         companyFee: String(currentItem.companyFee),
        //         cardDay: String(currentItem.cardDay)
        //     }
        //     if (readonly) {//1待审核，2审核通过，3审核不通过，4已退款
        //         obj.status = status === 1 || status === 4 ? "" : status
        //         obj.auditReason = auditReason
        //     }
        //     setFieldsValue(obj)
        // }

    }


    okHandler = () => {
        const { onOk, form: { setFields }, currentItem } = this.props
        this.props.form.validateFields((err, values) => {
            console.log(values)
            let errorFlag = false
            if (err) {
                errorFlag = true
            }
            if (errorFlag) {
                return
            }
            values = { ...values }
            onOk(values)
        })
    }

    setValue = ({ ImgList, remove }) => {
        console.log(ImgList)
        this.setState({ fileList: ImgList })
    }

    renderAudit = () => {
        const { currentItem, form, loading } = this.props
        const { fileList } = this.state
        const { companyFee, cardDay, lossRemake, readonly, auditReason } = currentItem
        const { getFieldDecorator, getFieldValue } = form
        const loadingFlag = loading.effects[`batteryLose/audit`] || readonly
        return (
            <Form horizontal onSubmit={!readonly ? this.okHandler : false}>

                <FormItem
                    {...formItemLayout}
                    label="审批"
                >
                    {
                        getFieldDecorator('applyStatus', {
                            rules: [
                                { required: true, message: "请选择审批状态" }
                            ]
                        })(
                            <RadioGroup disabled={loadingFlag}>
                                <Radio value={4}>同意退款</Radio>
                                <Radio value={3}>拒绝退款</Radio>
                            </RadioGroup>
                        )
                    }
                </FormItem>
                <RemarksValidator
                    name="remake"
                    message="请填写备注, 字数最多120位"
                    loadingFlag={loadingFlag}
                    inputCounts={readonly ? auditReason : 0}
                    required={true}
                    form={form}
                />

                <FormItem
                    {...formItemLayout}
                    label="凭证"
                >
                    {
                        getFieldDecorator('applyImages', {
                            rules: [
                                { message: "请选择凭证" }
                            ]
                        })(
                            <UploadImage
                                fileList={fileList}
                                setValue={this.setValue}
                                pageType={2}
                                uploadImgQuery={api.aduitimg}
                                handleRemoveQuery={api.deleteApplyImgs}
                                paramList={{
                                    refundId: currentItem.id
                                }}
                            />
                        )
                    }
                </FormItem>

            </Form>
        )
    }

    renderRemainderDayInfo = (t) => {
        if (!t) return ""
        const newT = JSON.parse(t)
        let str = []
        Object.keys(newT).forEach((item, index) => {
            str.push(<div>{`${item}: ${newT[item]}`}</div>)
        })
        return <div style={{ textAlign: "left" }}>{str}</div>
    }

    render() {
        const { currentItem, hideModal, loading, dataObj: { applyImgs } } = this.props
        const { pageType, depositCompanyOrderNos, readonly } = currentItem
        const loadingFlag = currentItem ? loading.effects[`refundApplication/approval`] : false
        console.log(readonly)
        return (
            <div>
                {
                    currentItem ? (
                            <Modal
                                title={<div>
                                    <p>
                                        <span>{`操作 - 用户: ${currentItem.userNickname}`} - </span>
                                        <b>{`${currentItem.refundType === 1 ? "押金" : "租金"}退款`}</b>
                                    </p>
                                </div>}
                                visible={currentItem}
                                onOk={this.okHandler}
                                confirmLoading={loadingFlag}
                                onCancel={hideModal}
                                maskClosable={!!readonly}
                                footer={
                                    readonly ? null : [
                                        <Button key="back" onClick={hideModal}>取消</Button>,
                                        <Button key="submit" type="primary" onClick={this.okHandler}
                                                loading={loadingFlag}>确定</Button>
                                    ]}
                            >
                                {
                                    <div>
                                        <div>
                                            <Row>
                                                <Col span={6} style={{
                                                    textAlign: "right",
                                                    paddingRight: "8px",
                                                    marginBottom: "10px"
                                                }}><span style={{ color: "#333" }}>户名: </span></Col>
                                                <Col span={14}><b
                                                    style={{ paddingLeft: "5px" }}>{currentItem.cardName || "---"}</b></Col>
                                            </Row>
                                            <Row>
                                                <Col span={6} style={{
                                                    textAlign: "right",
                                                    paddingRight: "8px",
                                                    marginBottom: "10px"
                                                }}><span style={{ color: "#333" }}>卡号: </span></Col>
                                                <Col span={14}><b
                                                    style={{ paddingLeft: "5px" }}>{currentItem.cardNum || "---"}</b></Col>
                                            </Row>
                                            <Row>
                                                <Col span={6} style={{
                                                    textAlign: "right",
                                                    paddingRight: "8px",
                                                    marginBottom: "10px"
                                                }}><span style={{ color: "#333" }}>银行: </span></Col>
                                                <Col span={14}><b
                                                    style={{ paddingLeft: "5px" }}>{currentItem.cardBank || "---"}</b></Col>
                                            </Row>
                                            <Row>
                                                <Col span={6} style={{
                                                    textAlign: "right",
                                                    paddingRight: "8px",
                                                    marginBottom: "10px"
                                                }}><span style={{ color: "#333" }}>开户区域: </span></Col>
                                                <Col span={14}><b
                                                    style={{ paddingLeft: "5px" }}>{currentItem.cardPrivnce + "-" + currentItem.cardCity}</b></Col>
                                            </Row>
                                            <Row>
                                                <Col span={6} style={{
                                                    textAlign: "right",
                                                    paddingRight: "8px",
                                                    marginBottom: "10px"
                                                }}><span style={{ color: "#333" }}>开户网点: </span></Col>
                                                <Col span={14}><b
                                                    style={{ paddingLeft: "5px" }}>{currentItem.cardOpenbank || "---"}</b></Col>
                                            </Row>
                                        </div>
                                        <div>
                                            {this.renderAudit()}
                                        </div>
                                        {/*<div>*/}
                                        {/*    <Row>*/}
                                        {/*        <Col span={6} style={{*/}
                                        {/*            textAlign: "right",*/}
                                        {/*            paddingRight: "8px",*/}
                                        {/*            marginBottom: "10px"*/}
                                        {/*        }}><span style={{ color: "#333" }}>凭证: </span></Col>*/}
                                        {/*        {*/}
                                        {/*            applyImgs.length ?*/}
                                        {/*                <Col span={14}>{<ViewImages btnName="查看" imgMsg={applyImgs}*/}
                                        {/*                                            btnTitle="查看凭证"/>}</Col>*/}
                                        {/*                :*/}
                                        {/*                <Col span={14}>无图片</Col>*/}
                                        {/*        }*/}
                                        {/*    </Row>*/}
                                        {/*</div>*/}
                                    </div>
                                }
                            </Modal>
                        )
                        :
                        null
                }
            </div>
        )
    }
}

CustomModal.propTypes = {}

export default CustomModal
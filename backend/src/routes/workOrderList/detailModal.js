import React from 'react'
import PropTypes from 'prop-types'
import { Form, Input, Modal, Button, Checkbox, Radio, Row, Col, Rate, message } from 'antd'
import CustomTreeSelectAll from "@/components/CustomTreeSelectAll"
import _ from "lodash"
import RemarksValidator from "../../components/remarksValidator"

const RadioGroup = Radio.Group
const FormItem = Form.Item
const { TextArea } = Input

const styles = {
    input: {
        marginBottom: '10px'
    },
    box: {
        padding: "0 20px",
        fontSize: "1.1em"
    },
    titleCss: {
        textAlign: "right",
        color: "#333",
        fontWeight: "600"
    },
    describeBox: {
        width: "100%",
        maxHeight: "200px",
        overflowY: "auto"
    },
    itemBox: {
        padding: "5px 0"
    },
    lineBox: {
        width: "90%",
        margin: "20px auto",
        borderTop: "1px solid #eee"
    }
}
const formItemLayout = {
    labelCol: {
        span: 3
    },
    wrapperCol: {
        span: 21
    },
    style: styles.input
}

export const detailItem = [
    { name: "标题", key: "doc.title" },
    {
        name: "描述",
        key: "doc.docDescribe",
        render: (t) => <div dangerouslySetInnerHTML={{ __html: t }} style={styles.describeBox}></div>
    },
    {
        name: "附件", key: "imgs", render: (t, r) =>
            <div>
                {
                    t.length ? t.map(item => <div><a href={item.imgUrl}>{item.imgName}</a></div>) : "---"
                }
            </div>
    },
    {
        name: "关联设备",
        key: "detailValues.province",
        render: (t, r) => t ?
            <div>{
                t + (r.detailValues.city ? "-" + r.detailValues.city : "")
                + (r.detailValues.erea ? "-" + r.detailValues.erea : "")
                + (r.detailValues.name ? "-" + r.detailValues.name : "")
                + (r.detailValues.door ? "-" + (r.detailValues.door + "号舱") : "")
            } 换电柜编号: {r.sno}</div>
            : "---"
    },
    { name: "工单类型", key: "docTypeName" },
    { name: "客户", key: "doc.docTypeName", render: () => "骑士换电" },
    { name: "受理人", key: "doc.receiverName" },
    { name: "抄送人", key: "doc.copyGiveName" },
    {
        name: "优先级",
        key: "doc.priority",
        render: t => t === 0 ? "低" : t === 1 ? "中" : t === 2 ? "高" : t === 3 ? "紧急" : "---"
    },
    { name: "分割线", key: "line" },
    { name: "创建时间", key: "doc.ctime" },
    { name: "受理时间", key: "doc.ctime" },
    { name: "完成时间", key: "doc.settlingTime" },
    { name: "处理时长", key: "doc.timeConsum", render: t => t !== null ? t + "小时" : "---" },
    { name: "分割线", key: "line" },
    { name: "原因", key: "doc.reason" },
    { name: "处理结果", key: "doc.procesResult" },
    { name: "改善意见", key: "doc.opinion" },
    { name: "分割线", key: "line" }
]

@Form.create()
class DetailModal extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    okHandler = () => {
        const {
            onOk, data, form: { validateFields, getFieldValue }
        } = this.props
        validateFields((err, values) => {
            console.log(err, values)
            if (err) {
                return
            }
            values.closeStatus = values.closeStatus ? 1 : 0
            onOk(values)
        })
    }

    render() {
        const { data, handleCancel, loading, workOrderList, treeData, treeDataPersonnel, departmentId, personnelId, form } = this.props
        const { getFieldDecorator, getFieldValue } = form
        const loadingFlag = loading.effects[`workOrderList/docremarkscore`]

        console.log(data)
        return (
            <Modal
                width="80%"
                style={{ top: "10%", height: "80%", borderRadius: "4px" }}
                title="工单详情"
                visible={data}
                onOk={this.okHandler}
                maskClosable={false}
                onCancel={() => {
                    handleCancel()
                }}
                footer={[
                    <Button key="back" onClick={() => {
                        handleCancel()
                    }}>取消</Button>,
                    <Button key="submit" type="primary" loading={loadingFlag} onClick={this.okHandler}>
                        提交
                    </Button>
                ]}
            >
                <div style={styles.box}>
                    {
                        data && detailItem.map(item => {
                            if (item.key === "line") {
                                return <div style={styles.lineBox}></div>
                            }
                            return <Row gutter={16} style={styles.itemBox}>
                                <Col span={3} style={styles.titleCss}>
                                    <div>{item.name}:</div>
                                </Col>
                                {
                                    item.render ?
                                        <Col
                                            span={21}>{item.render(_.get(data, item.key), data)}</Col>
                                        : <Col
                                            span={21}>{_.get(data, item.key) || "---"}</Col>
                                }
                            </Row>
                        })
                    }
                    {/*<Row gutter={16} style={styles.itemBox}>*/}
                    {/*    <Col span={3} style={styles.titleCss}>*/}
                    {/*        <div>{item.name}:</div>*/}
                    {/*    </Col>*/}
                    {/*    {*/}
                    {/*        item.render ?*/}
                    {/*            <Col*/}
                    {/*                span={21}>{item.render(_.get(data, item.key), data)}</Col>*/}
                    {/*            : <Col*/}
                    {/*                span={21}>{_.get(data, item.key) || "---"}</Col>*/}
                    {/*    }*/}
                    {/*</Row>*/}
                </div>

                <Form horizontal onSubmit={this.okHandler}>
                    <RemarksValidator
                        formItemLayout={formItemLayout}
                        message="请填写备注, 字数最多200位"
                        loadingFlag={loadingFlag}
                        // required={pageType !== 2}
                        form={form}
                        propsTotal={200}
                        // inputCounts={currentItem.remarks}
                    />
                    <FormItem
                        {...formItemLayout}
                        label="整体评价"
                    >
                        {
                            getFieldDecorator('evaluate', {
                                rules: [
                                    {
                                        required: true,
                                        message: '请选择整体评价!'
                                    }
                                ]
                            })(
                                <Rate/>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="工单关闭"
                    >
                        {
                            getFieldDecorator('closeStatus', {
                                initialValue: false
                            })(
                                <Checkbox>关闭</Checkbox>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="问题是否解决"
                    >
                        {
                            getFieldDecorator('solveFlag', {
                                initialValue: 0,
                                rules: [
                                    {
                                        required: true,
                                        message: '请选择问题是否解决!'
                                    }
                                ]
                            })(
                                <RadioGroup>
                                    <Radio value={0}>未解决</Radio>
                                    <Radio value={1}>已解决</Radio>
                                </RadioGroup>
                            )
                        }
                    </FormItem>
                </Form>
            </Modal>
        )
    }
}

DetailModal.propTypes = {
    data: PropTypes.object,
    onOk: PropTypes.func,
    handleCancel: PropTypes.func
}

export default DetailModal

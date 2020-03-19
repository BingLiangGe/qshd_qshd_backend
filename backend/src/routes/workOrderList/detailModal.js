import React from 'react'
import PropTypes from 'prop-types'
import { Form, Input, Modal, Button, Checkbox, Radio, Row, Col, Rate, Collapse } from 'antd'
import CustomTreeSelectAll from "@/components/CustomTreeSelectAll"
import _ from "lodash"
import RemarksValidator from "../../components/remarksValidator"
import ViewImages from "../../components/ViewImages"

const RadioGroup = Radio.Group
const FormItem = Form.Item
const Panel = Collapse.Panel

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
        color: "rgba(0,0,0,.85)",
        fontWeight: "530"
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
        span: 18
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
                    t && t.length ? <div>
                        <ViewImages btnName="查看附件" imgMsg={t} btnTitle="点击查看附件"/>
                    </div> : "---"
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
            } 换电柜编号: {r["detailValues"]["sno"]}</div>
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
    { name: "分割线", key: "line" },
    {
        name: "历史备注", key: "docremarks", render: t => {
            if (t instanceof Array && t.length) {
                return <Collapse bordered={false} style={styles.describeBox}>
                    {
                        t.map(item => <Panel header={item.remarkPeople + " - " + item.ctime} key={item.id}>
                            <p>{item.content}</p>
                        </Panel>)
                    }
                </Collapse>
            } else {
                return null
            }
        }
    }
]

@Form.create()
class DetailModal extends React.Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    componentDidMount() {
        const { data } = this.props
        const { form: { setFieldsValue }, dispatch } = this.props
        const { doc } = data
        if (data && doc) {
            let obj = {
                evaluate: doc.evaluate,
                closeStatus: doc.closeStatus ? true : false,
                solveFlag: doc.solveFlag || undefined
            }
            setFieldsValue(obj)
        }
    }

    okHandler = () => {
        const {
            onOk, data, form: { validateFields, getFieldValue }, user
        } = this.props
        validateFields((err, values) => {
            if (err) {
                return
            }
            values.closeStatus = values.closeStatus ? 1 : 0
            values = {
                ...values,
                remarkPeople: user.nickName,
                remarkUserId: user.id,
                id: data.doc.id
            }
            onOk(values)
        })
    }

    render() {
        const { data, handleCancel, loading, workOrderList, treeData, treeDataPersonnel, departmentId, personnelId, form } = this.props
        const { getFieldDecorator, getFieldValue } = form
        const loadingFlag = loading.effects[`workOrderList/docremarkscore`]
        const { doc } = data
        const edited = doc && doc.closeStatus
        const solveFlagVal = doc && doc.solveFlag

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
                </div>

                <Form horizontal onSubmit={this.okHandler}>
                    <RemarksValidator
                        formItemLayout={formItemLayout}
                        message="请填写备注, 字数最多200位"
                        loadingFlag={loadingFlag}
                        name="remark"
                        form={form}
                        propsTotal={200}
                    />
                    <FormItem
                        {...formItemLayout}
                        label="整体评价"
                    >
                        {
                            getFieldDecorator('evaluate', {
                                rules: [
                                    {
                                        required: getFieldValue("closeStatus"),
                                        message: '请选择整体评价!'
                                    }
                                ]
                            })(
                                <Rate disabled={edited || loadingFlag}/>
                            )
                        }
                    </FormItem>
                    <FormItem
                        {...formItemLayout}
                        label="工单关闭"
                    >
                        {
                            getFieldDecorator('closeStatus', {
                                valuePropName: "checked"
                            })(
                                <Checkbox disabled={edited || loadingFlag}>关闭</Checkbox>
                            )
                        }
                    </FormItem>
                    {
                        getFieldValue("closeStatus") ?
                            <FormItem
                                {...formItemLayout}
                                label="问题是否解决"
                            >
                                {
                                    getFieldDecorator('solveFlag', {
                                        initialValue: solveFlagVal || 0,
                                        rules: [
                                            {
                                                required: true,
                                                message: '请选择问题是否解决!'
                                            }
                                        ]
                                    })(
                                        <RadioGroup disabled={edited || loadingFlag}>
                                            <Radio value={0}>未解决</Radio>
                                            <Radio value={1}>已解决</Radio>
                                        </RadioGroup>
                                    )
                                }
                            </FormItem>
                            : null
                    }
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

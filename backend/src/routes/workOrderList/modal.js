import React from 'react'
import PropTypes from 'prop-types'
import { Form, Input, Modal, Button, Row, Col, Radio, Select, InputNumber, message, Spin } from 'antd'
import CustomTreeSelectAll from "@/components/CustomTreeSelectAll"
import { priorityWorkStatus, workStatus } from "./filter"
import StreetSelect from "../../components/areaSelect"
import RichText from "../../components/richText"
import DocDetailList from "./docDetailList"
import { customDebounce } from "@/utils/util"
import _ from "lodash"
import { isSuccess } from "../../configs/error"

const RadioGroup = Radio.Group
const FormItem = Form.Item
const Search = Input.Search
const Option = Select.Option

const styles = {
    inputCss: {
        width: "100%"
    },
    input: {
        marginBottom: '10px'
    },
    textAlignRight: {
        textAlign: "right"
    },
    orderCountsBox: {
        backgroundColor: "#F2F2F2",
        borderRadius: "5px"
    },
    orderCountsItems: {
        padding: "0 10px",
        textAlign: "center"
    },
    noData: {
        textAlign: "center",
        color: "#ccc"
    }
}
const formItemLayout = {
    labelCol: {
        span: 5
    },
    wrapperCol: {
        span: 19
    },
    style: styles.input
}
const formItemCustomL = {
    labelCol: {
        span: 5
    },
    wrapperCol: {
        span: 8
    },
    style: styles.input
}

export const powerOptions = [
    { name: "查看所有", value: 0 },
    { name: "查看本部门", value: 1 }
]

export const orderStatus = [
    { name: "异常", value: -2 },
    { name: "过期", value: -1 },
    { name: "创建", value: 0 },
    { name: "支付中", value: 1 },
    { name: "支付完成", value: 2 },
    { name: "支付失败", value: 3 },
    { name: "使用中", value: 4 },
    { name: "订单完成", value: 5 },
    { name: "退款中", value: 6 },
    { name: "已退款", value: 7 },
    { name: "退款失败", value: 8 },
    { name: "已丢失", value: 9 },
    { name: "手动结束", value: 10 },
    { name: "系统自动结束", value: 11 },
    { name: "丢失归还", value: 12 }
]

export const orderNoMsg = [
    { title: "用户ID", key: "orderUserId" },
    {
        title: "区域",
        key: "province",
        render: (t, r) => t ? t + (r.city ? "-" + r.city : "") + (r.erea ? "-" + r.erea : "") : "---"
    },
    { title: "下单时间", key: "orderCtime" },
    { title: "电池条码", key: "barCode" },
    { title: "订单类型", key: "orderType", render: (t) => t === 0 ? "单电" : t === 1 ? "双电" : "---" },
    {
        title: "订单状态", key: "orderStatus", render: (t) => {
            for (let i = 0; i < orderStatus.length; i++) {
                if (t === orderStatus[i].value) {
                    return orderStatus[i].name
                }
            }
        }
    }
]

@Form.create()
class MyModal extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            receiverLabel: undefined,
            personnelLabel: undefined,
            orderValue: undefined,
            docDetailListVisible: null,
            snoSearchLoadingFlag: false,
            subTitle: undefined
        }
        this.docDetailListQuery = "workOrderList/getDocDetailTable"
        this.fetchSnoMsg = customDebounce(this.fetchSnoMsg, 800)
        this.getSnoMsg = customDebounce(this.getSnoMsg, 400)
        this.fillTitle = customDebounce(this.fillTitle, 200)
    }

    clearPropsData = () => {
        const { dispatch } = this.props
        dispatch({
            type: "workOrderList/set",
            payload: {
                orderMsg: undefined,
                orderCountsObj: undefined,
                cabinetList: undefined,
                doorList: undefined,
                pageCopy: undefined
            }
        })
        this.setState({
            orderValue: undefined
        })
        this.faultChangeValue()
    }

    componentWillUnmount() {
        this.clearPropsData()
    }

    componentDidMount() {
        const { data } = this.props
        const { form: { setFieldsValue }, dispatch } = this.props
        if (data && data.id) {
            const itemData = data.id.doc
            const formVisibleFlag = ((itemData.docType !== undefined && itemData.docType !== null) && this.getTypeListFlag(itemData.docType))
            const detailvalue = formVisibleFlag === 2 ? data.id.docOrderDetail : data.id.detail

            // 公共数据
            const docType = itemData.docType !== null ? itemData.docType : ""
            const subTitleIndex = itemData.title.lastIndexOf("【")
            const title = itemData.title !== null ?
                [
                    itemData.title.substring(0, (subTitleIndex !== -1 ? subTitleIndex : itemData.title.length)),
                    subTitleIndex !== -1 ? itemData.title.substring(subTitleIndex) : undefined
                ]
                : []
            let stateObj = {}
            if (title[1]) {
                stateObj = {
                    subTitle: title[1] ? title[1] : undefined
                }
            } else {
                this.fillTitle()
            }
            stateObj = {
                ...stateObj,
                receiverLabel: itemData.receiverName,
                personnelLabel: itemData.copyGiveName
            }


            let obj = {
                // 共用数据
                title: title[0],
                docDescribe: itemData.docDescribe || undefined,
                docType,
                receiverId: itemData.receiverId || undefined,
                copyGive: itemData.copyGive ? itemData.copyGive.split(",").map(Number) : undefined,
                priority: itemData.priority !== null ? itemData.priority : "",
                expectedTime: itemData.expectedTime !== null ? String(itemData.expectedTime) : "1",
                status: itemData.status !== null ? itemData.status : "",
                businessId: detailvalue.corporateId !== null ? detailvalue.corporateId : ""
            }
            if (formVisibleFlag === 2) {
                // 订单数据
                const orderNo = detailvalue.orderNo || undefined
                obj.orderNo = orderNo
                this.renderFormOrder({ orderNo })
            } else {
                // 电池/电柜数据(设备区域)
                const province = [detailvalue.province, detailvalue.city, detailvalue.area]
                const snoName = detailvalue.name !== null ? detailvalue.name : ""
                const sno = detailvalue.sno !== null ? detailvalue.sno : ""
                const door = detailvalue.door !== null ? detailvalue.door : ""
                const faultId = detailvalue.faultId !== null ? Number(detailvalue.faultId) : ""
                // this.area ? this.area.setValue(province, "street") : null
                this.renderFormCabinet({ province, sno, snoName, door, docType, faultId })
                obj = {
                    ...obj,
                    province,
                    // sno,
                    // door,
                    faultId
                }
            }

            setFieldsValue(obj)
            this.setState(stateObj)
        }
    }

    renderFormCabinet = (args) => {
        const { province, sno, snoName, door, docType, faultId } = args
        const { data, form: { setFieldsValue } } = this.props
        // dispatch({
        //     type: "workOrderList/getcabinetList",
        //     payload: {
        //         province: province[0],
        //         city: province[1],
        //         area: province[2]
        //     }
        // })
        // dispatch({
        //     type: "workOrderList/getdoorList",
        //     payload: sno
        // })
        this.fetchSnoMsg(snoName, (res) => {
            if (door && faultId) {
                this.queryOrderCounts({ type: docType, sno, fault: faultId })
            }
            if (isSuccess(res) && data && data.id) {
                this.getSnoMsg()
                const result = res.data && res.data[0] ? res.data[0] : {}
                setFieldsValue({
                    sno: {
                        key: result.sno,
                        label: result.name
                    },
                    door,
                    faultId
                })
            }
        })
    }

    renderFormOrder = (args) => {
        const { orderNo } = args
        this.setState({
            orderValue: orderNo
        })
        this.orderInputSearch(orderNo)
    }

    getItemName = (key, val, arr, returnName) => {
        let name = undefined
        for (let i = 0; i < arr.length; i++) {
            if (arr[i][key] === val) {
                name = arr[i][returnName]
            }
        }
        return name
    }

    okHandler = () => {
        const {
            onOk, data, form: { validateFields, getFieldValue },
            workOrderList: { orderMsg, cabinetList },
            userRelationData: { faultList, dtoList },
            user: { id, nickName }
        } = this.props
        const { subTitle } = this.state
        validateFields((err, values) => {
            if (err) {
                return
            }

            const { personnelLabel, receiverLabel } = this.state
            const formVisibleFlag = ((getFieldValue("docType") !== undefined) && this.getTypeListFlag(getFieldValue("docType")))
            if (data.id) {
                values = { ...values, id: data.id.doc.id }
            }

            if (formVisibleFlag === 2) {// 工单类型为订单
                if (!orderMsg) {
                    message.warn("请先搜索订单号, 确认订单信息再提交^_^")
                    return
                }
                values = {
                    ...values,
                    ...orderMsg
                }
            } else {// 工单类型为电池或电柜
                const snoItem = this.getSnoItem(values.sno.key)
                values = {
                    ...values,
                    province: snoItem.province,
                    city: snoItem.city,
                    area: snoItem.area,
                    name: this.getItemName("sno", values.sno.key, cabinetList, "name"),
                    fault: this.getItemName("value", values.faultId, faultList, "name"),
                    sno: values.sno.key
                }
            }

            values = {
                ...values,
                corporateId: values.businessId,
                corporateName: this.getItemName("value", values.businessId, dtoList, "name"),
                corporateType: this.getItemName("value", values.businessId, dtoList, "type")
            }

            if (receiverLabel) {
                values.receiverName = receiverLabel
            }
            values.copyGive = values.copyGive ? values.copyGive.toString() : values.copyGive
            if (personnelLabel) {
                values.copyGiveName = personnelLabel
            }

            values.createPeopleId = id
            values.createPeopleName = nickName
            values.title = (values.title !== undefined && values.title !== "" ? values.title : "") + subTitle

            onOk(values)
        })
    }

    changeTreeSelectValue = (key, val, field, label) => {
        const { dispatch, form: { setFieldsValue } } = this.props
        // dispatch({
        //     type: "sysUser/set",
        //     payload: {
        //         [key]: val
        //     }
        // })
        setFieldsValue({ [field]: val })
        if (label) {
            if (field === "receiverId") {
                this.setState({
                    receiverLabel: label ? label[0] : undefined
                })
            } else {
                this.setState({
                    personnelLabel: label ? label.toString() : undefined
                })
            }
        }
    }

    queryOrderCounts = (args) => {
        const { dispatch } = this.props
        dispatch({
            type: "workOrderList/notfinishcount",
            payload: args
        })
    }

    orderInputSearch = (val) => {
        const { dispatch } = this.props
        dispatch({
            type: "workOrderList/getOrder",
            payload: val
        })
        this.queryOrderCounts({ orderNo: val })
    }

    orderInputChange = (e) => {
        const { dispatch, workOrderList: { orderMsg } } = this.props
        let val = e.target.value
        val = val.replace(/[^0-9]*/g, "")
        this.setState({
            orderValue: val
        })
        if (orderMsg) {
            dispatch({
                type: "workOrderList/set",
                payload: {
                    orderMsg: undefined
                }
            })
        }
    }

    getTypeListFlag = (id) => {
        const { userRelationData: { typeList } } = this.props
        for (let i = 0; i < typeList.length; i++) {
            if (typeList[i].id === id) {
                return typeList[i].flag
            }
        }
    }

    expectedTimeValidator = (rule, value, callback) => {
        const { form: { setFieldsValue } } = this.props
        if (isNaN(parseInt(value))) {
            callback("请填写期望时效(小时)!")
            return
        }
        let val = String(value).replace(/[^0-9]*/g, "")
        if (val < 1) val = 1
        setFieldsValue({ [rule.field]: parseInt(val) })
        callback()
    }

    priorityValidator = (rule, value, callback) => {
        const { form: { setFieldsValue } } = this.props
        // if (!value) {
        //     callback("请选择优先级")
        // }
        let time = value === 0 ? "72" : value === 1 ? "48" : value === 2 ? "24" : value === 3 ? "6" : undefined
        setFieldsValue({ [rule.field]: value, expectedTime: time })
        callback()
        this.fillTitle()
    }

    citysValidator = (rule, value, callback) => {
        const { dispatch } = this.props
        const { form: { setFieldsValue } } = this.props
        const flag = (value || []).some(v => (v === "" || !v))
        if (!flag) {
            dispatch({
                type: "workOrderList/getcabinetList",
                payload: {
                    province: value[0],
                    city: value[1],
                    area: value[2]
                }
            })
        } else {
            dispatch({
                type: "workOrderList/set",
                payload: {
                    cabinetList: undefined
                }
            })
        }
        setFieldsValue({ [rule.field]: value })
        callback()
    }

    faultChangeValue = () => {
        const { form: { setFieldsValue } } = this.props
        setFieldsValue({ door: "", faultId: "" })
    }

    getSnoItem = (key) => {
        const { workOrderList: { cabinetList } } = this.props
        const snoItem = (cabinetList || []).filter(a => a.sno === key)
        return snoItem[0] || {}
    }

    snoValidator = (rule, value, callback) => {
        try {
            const { dispatch, data } = this.props
            const { form: { setFieldsValue } } = this.props
            if (!data.id || data.id.detailValues.sno !== value.key) {
                this.faultChangeValue()
            }
            if (value) {
                this.inputQueryOrderCounts()
            } else {
                dispatch({
                    type: "workOrderList/set",
                    payload: {
                        doorList: undefined,
                        orderCountsObj: undefined
                    }
                })
            }
            this.setState({
                snoSearchLoadingFlag: false
            })
            setFieldsValue({ [rule.field]: value })
            callback()
            this.getSnoMsg()
            this.fillTitle()
        } catch (e) {
            callback(e)
        }
    }

    fetchSnoMsg = (val, func) => {
        const { dispatch } = this.props
        if (val) {
            this.setState({ snoSearchLoadingFlag: true })
            new Promise(resolve => {
                dispatch({
                    type: "workOrderList/getCabintLikeName",
                    payload: val,
                    resolve
                })
            }).then(res => {
                this.setState({ snoSearchLoadingFlag: false })
                func instanceof Function && func(res)
            })
        }
    }

    getSnoMsg = () => {
        try {
            const { form: { getFieldValue, setFieldsValue }, dispatch } = this.props
            const title = this.getSnoItem(getFieldValue("sno").key)
            setFieldsValue({
                province: title.province + "-" + title.city + "-" + title.area
            })
            const newData = [{ name: "请选择舱门", value: "" }]
            title.doors.forEach(item => {
                newData.push({ name: item + "号舱门", value: item })
            })
            dispatch({
                type: "workOrderList/set",
                payload: {
                    doorList: newData
                }
            })
        } catch (e) {
            console.error(e)
        }
    }

    inputQueryOrderCounts = () => {
        const { form: { getFieldValue } } = this.props
        const fault = getFieldValue("faultId")
        const docType = getFieldValue("docType")
        const sno = getFieldValue("sno")
        if (fault) {
            this.queryOrderCounts({ type: docType, sno: sno.key, fault })
        }
    }

    faultValidator = (rule, value, callback) => {
        const { form: { setFieldsValue }, dispatch } = this.props
        if (value) {
            this.inputQueryOrderCounts()
        } else {
            dispatch({
                type: "workOrderList/set",
                payload: {
                    orderCountsObj: undefined
                }
            })
        }
        setFieldsValue({ [rule.field]: value })
        callback()
        this.fillTitle()
    }

    changeInfo = (docDescribe) => {
        const { form: { setFieldsValue } } = this.props
        setFieldsValue({ docDescribe })
    }

    showDocDetailTable = (args) => {
        const { dispatch } = this.props
        this.setState({
            docDetailListVisible: args
        })
        // dispatch({
        //     type: this.docDetailListQuery,
        //     payload: args
        // })
    }

    fillTitle = () => {
        try {
            const { form: { setFieldsValue, getFieldsValue }, workOrderList: { doorList }, userRelationData: { typeList, faultList } } = this.props
            const { priority, sno, docType, faultId, door } = getFieldsValue()
            const docTypeStr = docType ? typeList.filter(_ => _.id === docType)[0].name : ""
            const faultIdStr = faultId ? "－" + faultList.filter(_ => _.id === faultId)[0].name : ""
            const priorityStr = priority ? " 优先级：" + priorityWorkStatus.filter(_ => _.value === priority)[0].name : ""
            const snoStr = sno ? "－" + sno.label : ""
            const doorStr = door ? doorList.filter(_ => _.value === door)[0].name : ""
            const title = `【${docTypeStr}${priorityStr}${snoStr}${doorStr}${faultIdStr}】`
            this.setState({ subTitle: title })
        } catch (e) {
            console.error(e)
            return undefined
        }
    }

    render() {
        const {
            data, handleCancel, loading, workOrderList, treeData, userRelationData: { typeList, dtoList, faultList },
            treeDataClassDisabled, treeDataPersonnel, departmentId, personnelId,
            form: { getFieldDecorator, getFieldValue, setFieldsValue },
            dispatch
        } = this.props
        const { orderValue, docDetailListVisible, snoSearchLoadingFlag, subTitle } = this.state
        const { orderMsg, orderCountsObj, cabinetList, doorList, pageCopy } = workOrderList
        const flag = data.id && !pageCopy
        const loadingFlag = loading.effects[`workOrderList/${flag ? "update" : "add"}`]
        const itemData = data.id && data.id.doc
        const formVisibleFlag = flag ?
            ((itemData.docType !== undefined && itemData.docType !== null) && this.getTypeListFlag(itemData.docType))
            : ((getFieldValue("docType") !== undefined && getFieldValue("docType") !== null) && this.getTypeListFlag(getFieldValue("docType")))
        const docDescribe = data && data.id && data.id.doc && data.id.doc.docDescribe ? data.id.doc.docDescribe : null
        const detailValues = data.id && data.id.detailValues

        return (
            <div>
                <Modal
                    width="80%"
                    style={{ top: "10%", height: "80%", borderRadius: "4px" }}
                    keyboard={false}
                    title={`${flag ? "编辑" : "创建"}工单`}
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
                    <Form horizontal onSubmit={this.okHandler}>
                        <FormItem
                            {...formItemLayout}
                            label="工单标题"
                            extra={subTitle}
                        >
                            {
                                getFieldDecorator('title', {
                                    rules: [
                                        { required: false, message: "请填写工单标题, 位数最多200位", max: 200 }
                                    ]
                                })(
                                    <Input
                                        style={styles.inputCss}
                                        placeholder="请填写工单标题"
                                        disabled={loadingFlag}
                                        // addonAfter={subTitle}
                                    />
                                )
                            }
                        </FormItem>

                        <Form.Item
                            labelCol={{ span: 5 }}
                            wrapperCol={{ span: 19 }}
                            label="工单描述"
                        >
                            {getFieldDecorator('docDescribe', {
                                rules: [{ required: true, message: '请填写工单描述', whitespace: true }]
                            })(
                                <RichText
                                    disabled={loadingFlag}
                                    changeInfo={this.changeInfo}
                                    protocolInfo={docDescribe}
                                    placeholder="请填写工单描述"
                                    contentStyle={{ width: "100%", height: "200px" }}
                                />
                            )}
                        </Form.Item>

                        <FormItem
                            {...formItemLayout}
                            label="所属工单类型"
                        >
                            {
                                getFieldDecorator('docType', {
                                    initialValue: "",
                                    rules: [
                                        { required: true, message: "请选择所属工单类型" }
                                    ]
                                })(
                                    <Select onChange={() => {
                                        this.fillTitle()
                                        this.clearPropsData()
                                    }} showSearch optionFilterProp="children"
                                            disabled={loadingFlag}>
                                        {(typeList || []).map(o =>
                                            <Option
                                                value={o.value}
                                                className="overflow_1"
                                                title={o.name}
                                            >{o.name}</Option>)}
                                    </Select>
                                )
                            }
                        </FormItem>

                        {
                            formVisibleFlag === 2 ?
                                <FormItem
                                    {...formItemLayout}
                                    label="订单相关"
                                >
                                    {
                                        getFieldDecorator('orderNo', {
                                            rules: [
                                                {
                                                    required: true,
                                                    message: "请填写订单编号, 搜索订单信息并确认",
                                                    whitespace: true,
                                                    max: 32
                                                }
                                                // { validator: this.orderNoValidator }
                                            ]
                                        })(
                                            <div>
                                                <Row>
                                                    <Col span={8}>
                                                        <Row gutter={16}>
                                                            <Col span={7} style={styles.textAlignRight}>订单编号:</Col>
                                                            <Col span={17}>
                                                                <Search
                                                                    value={orderValue}
                                                                    disabled={loadingFlag}
                                                                    placeholder="订单编号, 搜索订单信息并确认"
                                                                    onSearch={this.orderInputSearch}
                                                                    onChange={this.orderInputChange}
                                                                />
                                                            </Col>
                                                        </Row>
                                                    </Col>
                                                </Row>
                                                <Row gutter={16}>
                                                    {
                                                        orderMsg && orderNoMsg.map(item => <Col span={8}>
                                                            <Row gutter={16}>
                                                                <Col span={7}
                                                                     style={styles.textAlignRight}>{item.title}:</Col>
                                                                {
                                                                    item.render ?
                                                                        <Col
                                                                            span={17}>{item.render(orderMsg[item.key], orderMsg)}</Col>
                                                                        : <Col
                                                                            span={17}>{orderMsg[item.key] || "---"}</Col>
                                                                }
                                                            </Row>
                                                        </Col>)
                                                    }
                                                    {
                                                        orderCountsObj &&
                                                        <Col span={8}>
                                                            <Row gutter={16}>
                                                                <Col span={7} style={styles.textAlignRight}>工单数:</Col>
                                                                <Col span={17}>
                                                                    <Row style={styles.orderCountsBox} gutter={16}>
                                                                        <Col span={12}>工单总计: <span
                                                                            style={styles.orderCountsItems}>{orderCountsObj.total}</span></Col>
                                                                        <Col
                                                                            span={12}>进行中: <a
                                                                            style={styles.orderCountsItems}
                                                                            title="查看详情"
                                                                            onClick={() => {
                                                                                this.showDocDetailTable({
                                                                                    orderNo: getFieldValue("orderNo"),
                                                                                    docType: getFieldValue("docType"),
                                                                                    status: 0
                                                                                })
                                                                            }}
                                                                        >{orderCountsObj.use}</a></Col>
                                                                    </Row>
                                                                </Col>
                                                            </Row>
                                                        </Col>
                                                    }

                                                </Row>
                                            </div>
                                        )
                                    }
                                </FormItem>
                                : null
                        }

                        {
                            formVisibleFlag === 0 || formVisibleFlag === 1 ?
                                <FormItem label="站点名称" {...formItemCustomL}>
                                    {getFieldDecorator('sno', {
                                        // initialValue: "",
                                        rules: [
                                            {
                                                required: true,
                                                message: '请输入站点名称!'
                                            },
                                            { validator: this.snoValidator }
                                        ]
                                    })(
                                        <Select
                                            disabled={loadingFlag}
                                            showSearch
                                            labelInValue
                                            style={{ width: '100%' }}
                                            placeholder="请输入站点名称"
                                            optionFilterProp="children"
                                            onSearch={this.fetchSnoMsg}
                                            onSelect={this.snoOnSelect}
                                            notFoundContent={snoSearchLoadingFlag ? <Spin size="small"/> : null}
                                        >
                                            {
                                                (cabinetList || []).map(r => <Option value={r.sno}
                                                                                     title={r.name}>{r.name}</Option>)
                                            }
                                        </Select>
                                    )
                                    }
                                </FormItem>
                                : null
                        }

                        {
                            formVisibleFlag === 0 || formVisibleFlag === 1 ?
                                <FormItem label="设备区域" {...formItemCustomL}>
                                    {getFieldDecorator('province', {
                                        initialValue: "",
                                        rules: [
                                            { required: true, message: '请先选择站点, 自动填充该值' }
                                            // { validator: this.citysValidator }
                                        ]
                                    })(
                                        // <StreetSelect
                                        //     ref={d => this.area = d}
                                        //     placeholder={"请选择设备区域"}
                                        // />
                                        <Input readOnly disabled={loadingFlag} placeholder="请先选择站点, 自动填充该值"/>
                                    )}
                                </FormItem>
                                : null
                        }

                        {
                            formVisibleFlag === 0 || formVisibleFlag === 1 ?
                                <FormItem label="舱门" {...formItemCustomL}>
                                    {getFieldDecorator('door', {
                                        initialValue: "",
                                        rules: [
                                            {
                                                required: false,
                                                message: '请选择舱门!'
                                            }
                                        ]
                                    })(
                                        <Select
                                            disabled={!doorList || loadingFlag}
                                            onChange={() => this.fillTitle()}
                                        >{
                                            (doorList || []).map(r =>
                                                <Option value={r.value}>{r.name}</Option>)
                                        }</Select>)
                                    }
                                </FormItem>
                                : null
                        }

                        {
                            formVisibleFlag === 0 || formVisibleFlag === 1 ?
                                <FormItem
                                    {...formItemCustomL}
                                    label="故障"
                                >
                                    {
                                        getFieldDecorator('faultId', {
                                            initialValue: "",
                                            rules: [
                                                { required: true, message: "请选择故障" },
                                                { validator: this.faultValidator }
                                            ]
                                        })(
                                            <Select disabled={loadingFlag} showSearch
                                                    optionFilterProp="children">
                                                {
                                                    (faultList.filter((a, b) => !b || getFieldValue("docType") === a.docTypeId) || []).map((o, i) => {
                                                        return <Option
                                                            value={o.value}
                                                            className="overflow_1"
                                                            title={o.name}
                                                        >{o.name}</Option>
                                                    })
                                                }
                                            </Select>
                                        )
                                    }
                                </FormItem>
                                : null
                        }

                        {
                            (formVisibleFlag === 0 || formVisibleFlag === 1) && orderCountsObj &&
                            <Row gutter={32}>
                                <Col span={5} style={styles.textAlignRight}>工单数:</Col>
                                <Col span={5}>
                                    <Row style={{ ...styles.orderCountsBox, ...styles.input, lineHeight: "30px" }}
                                         gutter={16}>
                                        <Col span={12}>工单总计: <span
                                            style={styles.orderCountsItems}>{orderCountsObj.total}</span></Col>
                                        <Col
                                            span={12}>进行中: <a
                                            style={styles.orderCountsItems}
                                            title="查看详情"
                                            onClick={() => {
                                                this.showDocDetailTable({
                                                    sno: getFieldValue("sno").key,
                                                    docType: getFieldValue("docType"),
                                                    faultId: getFieldValue("faultId"),
                                                    status: 0
                                                })
                                            }}
                                        >{orderCountsObj.use}</a></Col>
                                    </Row>
                                </Col>
                            </Row>
                        }

                        <FormItem label="代理/运营商" {...formItemCustomL}>
                            {getFieldDecorator('businessId', {
                                initialValue: dtoList.length > 1 ? 1 : "",
                                rules: [
                                    {
                                        required: true,
                                        message: '请选择代理/运营商!'
                                    }
                                ]
                            })(<Select showSearch optionFilterProp="children" disabled={loadingFlag}>{
                                dtoList.map(r => <Option value={r.value} data-item={r}>{r.name}</Option>)
                            }</Select>)}
                        </FormItem>

                        <FormItem
                            {...formItemCustomL}
                            label="工单受理人"
                        >
                            {
                                getFieldDecorator('receiverId', {
                                    rules: [
                                        {
                                            required: true,
                                            message: '请选择工单受理人!'
                                        }
                                    ]
                                })(
                                    <CustomTreeSelectAll
                                        disabled={loadingFlag}
                                        onChange={(val, label) => this.changeTreeSelectValue("personnelId", val, "receiverId", label)}
                                        treeData={treeDataClassDisabled}
                                    />
                                )
                            }
                        </FormItem>

                        <FormItem
                            {...formItemCustomL}
                            label="工单抄送人"
                        >
                            {
                                getFieldDecorator('copyGive', {
                                    rules: [
                                        {
                                            required: false,
                                            message: '请选择工单抄送人!'
                                        }
                                    ]
                                })(
                                    <CustomTreeSelectAll
                                        disabled={loadingFlag}
                                        onChange={(val, label) => this.changeTreeSelectValue("personnelId", val, "copyGive", label)}
                                        treeData={treeDataPersonnel}
                                        treeCheckable={true}
                                    />
                                )
                            }
                        </FormItem>


                        <FormItem label="优先级" {...formItemCustomL}>
                            {getFieldDecorator('priority', {
                                initialValue: "",
                                rules: [
                                    {
                                        required: true,
                                        message: '请选择优先级!'
                                    },
                                    { validator: this.priorityValidator }
                                ]
                            })(
                                <Select disabled={loadingFlag}>{
                                    priorityWorkStatus.map(r => <Option value={r.value}
                                                                        data-item={r}>{r.name}</Option>)
                                }</Select>
                            )}
                        </FormItem>

                        <FormItem label="期望时效(小时)" {...formItemCustomL}>
                            {getFieldDecorator('expectedTime', {
                                initialValue: undefined,
                                rules: [
                                    { required: true, message: '请先选择优先级, 自动填充该值' }
                                    // { validator: this.expectedTimeValidator }
                                ]
                            })(
                                // <InputNumber min={1} max={1000}/>
                                <Input readOnly placeholder="请先选择优先级, 自动填充该值"/>
                            )}
                        </FormItem>

                        <FormItem label="工单状态" {...formItemCustomL}>
                            {getFieldDecorator('status', {
                                initialValue: 0,
                                rules: [
                                    {
                                        required: true,
                                        message: '请选择工单状态!'
                                    }
                                ]
                            })(
                                <Select disabled={loadingFlag}>{
                                    workStatus.map(r => <Option value={r.value} data-item={r}
                                                                disabled={!flag && r.value > 0}>{r.name}</Option>)
                                }</Select>
                            )}
                        </FormItem>
                    </Form>
                </Modal>
                {
                    docDetailListVisible ?
                        <DocDetailList
                            queryData={docDetailListVisible}
                            modalTitle={() => {
                                let str = ""
                                if (detailValues) {
                                    str = formVisibleFlag === 2 ? "订单号: " + detailValues.orderNo :
                                        detailValues.name + " - " + detailValues.door + "舱"
                                } else {
                                    str = formVisibleFlag === 2 ? "订单号: " + orderValue :
                                        this.getItemName("sno", getFieldValue("sno"), cabinetList, "name") + " - " + getFieldValue("door") + "舱"
                                }
                                return str + (formVisibleFlag === 0 ? " - 电池类 " : formVisibleFlag === 1 ? " - 电柜类 " : formVisibleFlag === 2 ? " - 订单类 " : "")
                            }
                            }
                            onCancel={() => this.setState({ docDetailListVisible: null })}
                            dispatch={dispatch}
                            loading={loading}
                            workOrderList={workOrderList}
                        />
                        : null
                }
            </div>
        )
    }
}

MyModal.propTypes = {
    data: PropTypes.object,
    onOk: PropTypes.func,
    handleCancel: PropTypes.func
}

export default MyModal

import React from 'react'
import { Form, Input, Modal, Radio, message } from 'antd'
import _ from 'lodash'
import AddItem from './addItem'
import ProvinceSelect from '../../components/provinceSelect'

const FormItem = Form.Item
const RadioGroup = Radio.Group

const formItemLayout = {
    labelCol: {
        span: 6
    },
    wrapperCol: {
        span: 14
    }
}

const keys = {
    name: '收费名称',
    price: '基础单价',
    deposit: '押金金额',
    area: '收费地区',
    serviceType: '服务类型',
    beOverdueFee: '逾期占用价格',
    beOverdueNub: '逾期宽限天数'
}

const validateFun = {
    modeName: text => {
        return /^[\u4e00-\u9fa5a-zA-Z0-9]{1,40}$/.test(text) ? null : '收费名称最多输入40个字符,且不能包含特殊字符'
    }
}

class Detail extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            name: _.get(props, 'detail.name', ''),
            price: _.get(props, 'detail.price', ''),
            deposit: _.get(props, 'detail.deposit', ''),
            discountType: _.get(props, 'detail.discountType', 0),
            serviceType: _.get(props, 'detail.serviceType', 0),
            beOverdueFee: _.get(props, 'detail.beOverdueFee', 0),
            beOverdueNub: _.get(props, 'detail.beOverdueNub', 0),
            error: {}
        }
    }

    componentWillReceiveProps(nextProps) {
        let { detail } = nextProps
        const newState = {}
        if (detail !== this.props.detail) {
            detail = detail || {}
            newState.name = detail.name
            newState.price = detail.price
            newState.deposit = detail.deposit
            newState.discountType = detail.discountType
            newState.serviceType = detail.serviceType
            newState.beOverdueFee = detail.beOverdueFee
            newState.beOverdueNub = detail.beOverdueNub
            newState.error = {}
        }
        this.setState(newState, () => {
            if (!detail) return
            const sv = !detail.province && !detail.city ? [] : [detail.province, detail.city]
            this.area && sv.length ? this.area.setValue(sv) : null

            const { promotionList, giveList } = detail
            if (this.promote && promotionList && promotionList.length) {
                const arr = promotionList.map(v => ({ price: v.fee, num: v.num }))
                this.promote.setRules(arr)
            }
            if (this.give && giveList && giveList.length) {
                const arr = giveList.map(v => ({ price: v.fullNum, num: v.giveNum }))
                this.give.setRules(arr)
            }
        })
    }

    onOk = () => {
        const { onOk, detail } = this.props
        const { name, price, deposit, discountType = 0, serviceType = 0, beOverdueFee, beOverdueNub, error } = this.state
        const areas = this.area ? this.area.getValue('name') : null
        const promotes = this.promote ? this.promote.getRules() : null
        const gives = this.give ? this.give.getRules() : null
        const d = {
            name, price, deposit, discountType, serviceType, beOverdueFee, beOverdueNub,
            province: areas[0], city: areas[1]
        }
        let err = false
        for (let i in error) {

            if (error[i] && (i !== "promotionList" && i !== "giveList")) {
                err = true
                return
            }
        }
        if (err) return
        const newError = {}
        for (const k in d) {
            if (!d[k] && k !== 'discountType' && k !== "serviceType") newError[k] = `${keys[k]}为必填项`
        }
        if (newError.province || newError.city) {
            delete newError.province
            delete newError.city
            newError.area = `${keys.area}为必填项`
        }

        if (Object.keys(newError).some(k => newError[k])) {
            this.setState({ error: newError })
            return
        }

        if (discountType === 1) {
            if (!promotes || !promotes.length) {
                message.warning('至少需要一个收费价格')
                return
            }
            const has = promotes.find(v => v.prive === 0 || v.num === 0)
            if (has) {
                message.warning('单价或者单位不可以为0')
                return
            }
            // 收费价格设置项校验
            if (this.state.error && this.state.error.promotionList) {
                message.warning(this.state.error.promotionList)
                return
            }
            d.promotionList = promotes.map(v => ({ fee: v.price, num: v.num }))
        }

        if (discountType === 2) {
            if (!gives || !gives.length) {
                message.warning('至少需要一个收费价格')
                return
            }
            const has = gives.find(v => v.prive === 0 || v.num === 0)
            if (has) {
                message.warning('单价或者单位不可以为0')
                return
            }
            // 收费价格设置项校验
            if (this.state.error && this.state.error.giveList) {
                message.warning(this.state.error.giveList)
                return
            }
            d.giveList = gives.map(v => ({ fullNum: v.price, giveNum: v.num }))
        }
        detail.id ? d.id = detail.id : null
        onOk(d)
    }

    nameChange = e => {
        const { error } = this.state
        const val = e.target.value.substr(0, 100)
        const state = { name: val, error: { ...error } }
        state.error.name = validateFun.modeName(state.modeName)
        this.setState(state)
    }

    areaChange = v => {
        const { error } = this.state
        let areaError = null
        if (!v[0]) areaError = '请选择收费地区'
        if (!v[1]) areaError = '请选择到市'
        if (v[0] && v[1]) areaError = null
        this.setState({
            error: { ...error, area: areaError },
            province: v[0],
            city: v[1]
        })
    }

    priceChange = e => {
        const { error } = this.state
        const val = e.target.value.replace(/[^0-9\.]/ig, "")
        const priceError = !/^[0-9]{1,5}([.]\d{1,2})?$/.test(val) ? '请输入合法的数字, 小于10万, 最多两位小数' : null
        this.setState({ error: { ...error, price: priceError }, price: val })
    }

    beOverdueFeeChange = e => {
        const { error } = this.state
        const val = e.target.value.replace(/[^0-9\.]/ig, "")
        const beOverdueFeeError = !/^[0-9]{1,5}([.]\d{1,2})?$/.test(val) ? '请输入合法的数字, 小于10万, 最多两位小数' : null
        this.setState({ error: { ...error, beOverdueFee: beOverdueFeeError }, beOverdueFee: val })
    }

    beOverdueNubChange = e => {
        const { error } = this.state
        const val = e.target.value.replace(/[^0-9\.]/ig, "")
        const beOverdueNubError = !/^\+?[1-9][0-9]{0,5}$/.test(val) || (val < 3) ? '请输入合法的数字, 最少3天, 小于10万的正整数' : null
        this.setState({ error: { ...error, beOverdueNub: beOverdueNubError }, beOverdueNub: val })
    }

    depositChange = e => {
        const { error } = this.state
        const val = e.target.value.replace(/[^0-9\.]/ig, "")
        const depositError = !/^[0-9]{1,5}([.]\d{1,2})?$/.test(val) ? '请输入合法的数字, 小于10万, 最多两位小数' : null
        this.setState({ error: { ...error, deposit: depositError }, deposit: val })
    }

    radioChange = (e) => {
        this.setState({
            discountType: e.target.value
        })
    }

    serviceTypeChange = (e) => {
        this.setState({
            serviceType: e.target.value
        })
    }

    promotionChange = (e) => {
        const { error } = this.state
        this.setState({ error: { ...error, promotionList: e } })
    }

    giveChange = (e) => {
        const { error } = this.state
        this.setState({ error: { ...error, giveList: e } })
    }


    handleCancel = () => {
        this.setState({ error: {} })
        this.props.dispatch({
            type: 'feeStandard/set',
            payload: {
                detail: null
            }
        })
    }

    render() {
        const { name, price, deposit, discountType = 0, serviceType = 0, beOverdueFee, beOverdueNub, error } = this.state
        const { detail, loading } = this.props
        const isDetail = detail && !!detail.id
        const loadingFlag = loading.effects[`feeStandard/${isDetail ? 'edit' : 'add'}`]
        return (
            <Modal
                title={detail && detail.id ? '收费模式详情' : '添加收费模式'}
                visible={!!detail}
                confirmLoading={loadingFlag}
                maskClosable={false}
                onOk={this.onOk}
                onCancel={this.handleCancel}
                // key={!!detail ? 'feeModal' : Math.random()}
            >
                <Form layout="horizontal">
                    <FormItem
                        label="收费名称"
                        hasFeedback {...formItemLayout}
                        help={error.name}
                        validateStatus={error.name ? 'error' : null}
                        required
                    >
                        <Input value={name} onChange={this.nameChange} placeholder="请输入收费名称" style={{ width: '80%' }}/>
                    </FormItem>
                    <FormItem
                        label="收费地区"
                        hasFeedback {...formItemLayout}
                        help={error.area}
                        validateStatus={error.area ? 'error' : null}
                        required
                    >
                        <ProvinceSelect
                            style={{ width: '80%' }}
                            ref={d => this.area = d}
                            onChange={this.areaChange}
                            placeholder="请选择收费地区"
                        />
                    </FormItem>
                    <FormItem
                        label="服务类型"
                        {...formItemLayout}
                        required
                    >
                        <RadioGroup onChange={this.serviceTypeChange} value={serviceType}>
                            <Radio value={0}>单电</Radio>
                            <Radio value={1}>双电</Radio>
                        </RadioGroup>

                    </FormItem>
                    <FormItem
                        label="基础单价"
                        hasFeedback {...formItemLayout}
                        help={error.price}
                        validateStatus={error.price ? 'error' : null}
                        required
                    >
                        <Input value={price} onChange={this.priceChange} placeholder="请输入基础单价"
                               style={{ width: '80%' }}/> 元/天
                    </FormItem>
                    <FormItem
                        label="缴纳押金"
                        hasFeedback {...formItemLayout}
                        help={error.deposit}
                        validateStatus={error.deposit ? 'error' : null}
                        required
                    >
                        <Input value={deposit} onChange={this.depositChange} placeholder="请输入基础单价"
                               style={{ width: '80%' }}/> 元
                    </FormItem>
                    <FormItem
                        label="优惠信息"
                        {...formItemLayout}
                    >
                        <RadioGroup onChange={this.radioChange} value={discountType}>
                            <Radio value={0}>不享受</Radio>
                            <Radio value={1}>促销价格</Radio>
                            <Radio value={2}>满送优惠</Radio>
                        </RadioGroup>

                    </FormItem>
                    {
                        discountType === 1 && (
                            <FormItem
                                label="促销价格"
                                hasFeedback {...formItemLayout}
                                help={error.promotionList}
                                validateStatus={error.promotionList ? 'error' : null}
                            >
                                <AddItem
                                    type={1}
                                    ref={d => this.promote = d}
                                    defaultValue={detail ? detail.promotionList : []}
                                    statusChange={this.promotionChange}
                                />
                            </FormItem>
                        )
                    }
                    {
                        discountType === 2 && (
                            <FormItem
                                label="满送优惠"
                                hasFeedback {...formItemLayout}
                                help={error.giveList}
                                validateStatus={error.giveList ? 'error' : null}
                            >
                                <AddItem
                                    type={2}
                                    ref={d => this.give = d}
                                    defaultValue={detail ? detail.giveList : []}
                                    statusChange={this.giveChange}
                                />
                            </FormItem>
                        )
                    }

                    <FormItem
                        label="逾期占用价格"
                        hasFeedback {...formItemLayout}
                        help={error.beOverdueFee}
                        validateStatus={error.beOverdueFee ? 'error' : null}
                        required
                    >
                        <Input value={beOverdueFee} onChange={this.beOverdueFeeChange} placeholder="请输入逾期占用价格"
                               style={{ width: '80%' }}/> 元
                    </FormItem>

                    <FormItem
                        label="逾期宽限天数"
                        hasFeedback {...formItemLayout}
                        help={error.beOverdueNub}
                        validateStatus={error.beOverdueNub ? 'error' : null}
                        required
                    >
                        <Input value={beOverdueNub} onChange={this.beOverdueNubChange} placeholder="请输入逾期宽限天数"
                               style={{ width: '80%' }}/> 天
                    </FormItem>

                    {
                        isDetail ? [
                            // <FormItem label="设备数量" hasFeedback {...formItemLayout}>
                            //     {detail.deviceCount || '---'}
                            // </FormItem>,
                            <FormItem label="修改时间" hasFeedback {...formItemLayout}>
                                {detail.utime || '---'}
                            </FormItem>,
                            <FormItem label="创建时间" hasFeedback {...formItemLayout}>
                                {detail.ctime || '---'}
                            </FormItem>
                        ] : null
                    }
                </Form>
            </Modal>
        )
    }
}

export default Detail

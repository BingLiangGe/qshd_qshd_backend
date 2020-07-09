/**
 * 按原型只有一个新建按钮
 */
import React, { Component } from 'react'
import { Button, Row, Col, Radio, message } from 'antd'
import DateRange, { dayToMoment } from '../../components/dateRange'
import { api as apiPaths } from '../../services/order'
import Export from '../../components/export'
import { columns } from './table'
import StreetSelect from '../../components/areaSelect'
import FilterBottons from "@/components/FilterBottons"
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"
import ReasonModal from '../../components/reasonModal'
import PowerExchangeOpt from "./powerExchangeOpt"
import Modal from "../stationActivity/modal"

const RadioButton = Radio.Button
const RadioGroup = Radio.Group

const styles = {
    main: {
        margin: '1em 0'
    },
    bv: {
        float: 'right'
    },
    select: {
        width: '8em'
    },
    rp: {
        display: 'inline-block',
        width: '200px',
        borderLeft: '1px solid #ccc',
        paddingLeft: '10px'
    },
    input: {
        width: '10em',
        margin: '0 1em'
    },
    dr: {
        display: 'inline-block',
        paddingLeft: '1em',
        borderLeft: '1px solid #ccc'
    },
    but: {
        marginRight: '1em'
    },
    s: {
        float: 'right'
    },
    rd: {
        marginTop: '2em'
    },
    p: {
        align: 'center'
    }
}

export const blwOptions = [
    { name: '订单号', value: 'orderNo' },
    { name: '电池条码', value: 'barSn' },
    // { name: '电池条码', value: 'barCode' },
    { name: '用户ID', value: 'userId' },
    { name: '用户呢称', value: 'userName' },
    { name: '设备MAC', value: 'deviceMac' },
    { name: '租借地点', value: 'leaseLocation' }
]

export const timeTypeOptions = [
    { name: '订单时长', value: '' },
    { name: '1分钟', value: '0-1' },
    { name: '5分钟', value: '0-5' },
    { name: '10分钟', value: '0-10' },
    { name: '15分钟', value: '0-15' },
    { name: '20分钟', value: '0-20' },
    { name: '25分钟', value: '0-25' },
    { name: '30分钟', value: '0-30' },
    { name: '30分钟以上', value: '30-0' }
]

const sels = [
    { name: '全部', value: '' },
    // { name: '支付完成', value: '2' },
    { name: '租赁中', value: '4' },
    { name: '已完成', value: '5' }
    // { name: '退款中', value: '6' },
    // { name: '已退款', value: '7' }
]

class Filter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'orderNo',
            timeTypeKey: "",
            keyWord: '',
            status: '',
            dateRange: dayToMoment(1),
            refundVisible: false
        }

        this.closeDoorApi = 'order/setCabinet'
    }

    getQueryData(reload) {
        const { keyWord, key, timeTypeKey, dateRange, status } = this.state
        const province = this.area && this.area.getValue()[0]
        const city = this.area && this.area.getValue()[1]
        const area = this.area && this.area.getValue()[2]
        return {
            province,
            city,
            area,
            [key]: keyWord,
            rentalTimeMin: Number(timeTypeKey.split("-")[0]) || "",
            entalTimeMax: Number(timeTypeKey.split("-")[1]) || "",
            status,
            random: reload === 1 ? Math.random() : undefined,
            beginTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : ''
        }
    }

    dateChange = dateRange => {
        this.setState({ dateRange })
    }

    change = e => {
        this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })
    }

    keyChange = key => {
        this.setState({ key, keyWord: '' })
    }

    timeTypeChange = key => {
        this.setState({ timeTypeKey: key, keyWord: '' })
    }

    changeRadio = e => {
        this.setState({ status: e.target.value }, () => {
            this.fillterComponentRef.search(1)
        })
    }

    search = (reload) => {
        // 收集参数，调用上层
        this.props.query({
            ...this.getQueryData(reload)
        })
    }


    reset = () => {
        // 清理参数，调用上层
        this.area.setValue([], "", () => {
            this.setState({
                key: 'orderNo',
                timeTypeKey: '',
                keyWord: '',
                status: '',
                dateRange: dayToMoment(1)
            }, this.search)
        })
    }

    modalHandleOk = (stationValue, args) => {
        const { dispatch } = this.props
        // const barCode = (refundItem.barCode === "---" || refundItem.barCode === "--" || refundItem.barCode === "") ? "未读到电池条码电池" : refundItem.barCode
        new Promise((resolve) => {
            dispatch({
                type: this.closeDoorApi,
                payload: {
                    // barCode,
                    mac: args.mac,
                    sno: null,
                    ctrlType: 1,
                    doors: args.doors,
                    reason: stationValue,
                    refundVisible: false
                },
                resolve
            })
        }).then(res => {
            this.setState({ refundVisible: false })
        })
    }

    render() {
        const { key, status, dateRange, refundVisible, powerOptVisible } = this.state
        const { importKeyWord, exportTitle, tableDisplay, togglePowerOptVisible, keys, order, dispatch, order: { reasonList }, loading } = this.props
        const reasonMsg = reasonList ? reasonList[0] : []
        return (
            <div className="filterPageMain">
                <FillterComponent
                    ref={ref => this.fillterComponentRef = ref}
                    searchInput={{
                        options: blwOptions,
                        key,
                        onInputChange: (e, that) => {
                            that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) })
                        }
                    }}
                    searchDateRange={{
                        dateRange,
                        defaultRange: [1, 7, 30]
                    }}
                    searchButtons={{
                        searchCallBack: this.props.query,
                        resetCallBack: (state) => {
                            this.setState({ status: "" })
                        }
                    }}
                    exportObj={{ columns, exportTitle, tableDisplay, ids: keys }}
                    workStatusList={[
                        {
                            key: "streetSelector",
                            initKey: ""
                        },
                        {
                            key: "customSelector",
                            options: timeTypeOptions,
                            initKey: "",
                            getParams: (content) => {
                                return {
                                    rentalTimeMin: Number(content.split("-")[0]) || "",
                                    entalTimeMax: Number(content.split("-")[1]) || ""
                                }
                            }
                        }
                    ]}
                    otherParams={{ status }}
                    searchLoading={loading.effects['order/query']}
                    resetLoading={loading.effects['order/query']}
                    refreshLoading={loading.effects['order/query']}
                />
                {importKeyWord ? null : (
                    <Row type="flex" justify="space-between">
                        <Col>
                            <RadioGroup value={this.state.status} onChange={this.changeRadio}>
                                {sels.map(v => <RadioButton value={v.value}>{v.name}</RadioButton>)}
                            </RadioGroup>
                        </Col>
                        <Col>
                            <Button onClick={() => this.setState({ refundVisible: true })} className="ant-btn opt-but"
                                    style={styles.but}>禁用舱门</Button>
                            <Button onClick={() => {
                                dispatch({
                                    type: "order/getCitys",
                                    payload: {}
                                })
                                togglePowerOptVisible(true)
                            }} className="ant-btn opt-but"
                                    style={styles.but}>手动换电</Button>
                        </Col>
                    </Row>
                )}

                {
                    refundVisible ? <ReasonModal
                            pageType={1} //页面类型
                            refundVisible={refundVisible} //是否显示隐藏modal
                            reasonMsg={reasonMsg} //原因列表
                            modalTitle={"禁用舱门"} //弹窗title
                            inputErrorMessage={"请输入禁用原因"} //输入框错误提示信息
                            loadingModal={loading.effects[this.closeDoorApi]} //加载loading
                            dispatch={dispatch}
                            modalHandleOk={(stationValue, args) => this.modalHandleOk(stationValue, args)} //确定回调函数
                            cancel={() => this.setState({ refundVisible: false })} //取消回调函数
                        />
                        : null
                }
            </div>
        )
    }
}

Filter.propTypes = {}

export default Filter

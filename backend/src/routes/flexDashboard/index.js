/**
 * @Description: new flex dashboard
 * @author pdl
 * @date 2020/5/8
 */

import React from 'react'
import PropTypes from 'prop-types'
import { connect } from 'dva'
import { Link } from 'dva/router'
import { Row, Col, Icon, Tooltip, Button, Select, Card, Spin, Radio, DatePicker } from 'antd'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import DigitalBoard from '../../components/digitalBoard'
import boardTypes from '../../components/digitalBoard/types'
import DateRange, { dayToMoment } from '../../components/dateRange'
import showInHeader from '../../components/decorator/showInHeader'
import { isReleaseVersion } from '../../components/permissionControl'
import { api } from '../../services/flexDashboard'
import cass from "classnames"
import css from "../../components/digitalBoard/style.less"
import PieChart from "./PieChart"
import BrokenLineChart from "./BrokenLineChart"
import MapChart from './mapChart'
import MapPointChart from "./mapPointChart"
import GeographyTable from "./geographyTable"
import _ from "lodash"
import UserChart from "./BoardItems/UserChart"
import OrderChart from "./BoardItems/OrderChart"
import BatteryChart from "./BoardItems/BatteryChart"
import CabinetChart from "./BoardItems/CabinetChart"
import ContrastBrokenLineChart from "./ContrastBrokenLineChart"
import classes from "./index.less"
import classNames from "classnames"
import UserFeatureChart from './UserFeatureChart'
import WorkOrderChart from './WorkOrderChart'
import AssertChart from './AssertChart'
import CitySelect from '@c/citySelect'
import moment from 'moment'
import { routerRedux } from 'dva/router'

const { Option } = Select

const styles = {
    selectView: {
        marginBottom: '20px'
    },
    view: {
        marginTop: '20px'
    },
    select: {
        width: '150px'
    },
    selectSmall: {
        width: '100px',
        margin: "0 10px"
    },
    but: {
        marginLeft: '1em'
    },
    ht: {
        background: '#00b1c8',
        padding: '1em',
        color: '#fff',
        'text-align': 'center',
        'border-radius': '8px',
        'margin-bottom': '1em',
        overflow: 'hidden',
        position: 'relative',
        width: '30px'
    },
    title: {
        'font-size': '18px',
        'font-weight': 'bold'
    },
    text: {
        'font-size': '70px',
        overflow: 'hidden',
        'text-overflow': 'ellipsis',
        'white-space': 'nowrap'
    },
    cardBody: {
        height: '100%'
    }
}

function show(pro, name) {
    const is = pro === '博力威电池'
    if (is) return name !== '设备地区分布' && name !== '设备地区分布排行' && name !== '设备订单率趋势'
    else return true
}

function showPanel(pro, name) {
    const is = pro === '博力威电池'
    if (name === '故障设备台数') return false
    else if (is) return name !== '昨日设备订单率'
    else return true
}

const defaultDate = dayToMoment(7)

// @showInHeader(['productSelect'])
@shouldComponentUpdate
class FlexDashboard extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            curCardIndex: 0
        }
    }

    changeQueryData = args => {
        const { dispatch, queryData } = this.props
        dispatch({
            type: "flexDashboard/set",
            payload: {
                queryData: { ...queryData, ...args }
            }
        })
    }
    changeBatteryCityType = (e) => {
        this.changeQueryData({ batteryCityType: e.target.value })
    }
    changeWarningDoc = e => {
        this.changeQueryData({ warningDoc: e.target.value })
    }
    changeBatteryPointType = (e) => {
        this.changeQueryData({ batteryPointType: e.target.value })
    }
    componentWillUnmount() {
        const { dispatch } = this.props
        dispatch({
            type: "flexDashboard/clearAllData"
        })
    }

    componentWillReceiveProps(nextProps, nextContext) {
        const { queryData, dispatch, flexDashboard } = nextProps
        const currentQueryData = this.props.queryData
        const currentDashboard = this.props.flexDashboard
        if (!_.isEqual(queryData, currentQueryData)) {
            const statePieVal = queryData.statePieChartVal === 1 ? "batteryStateData" : "batteryStateList"
            // const batteryVal = queryData.batteryCityType === 1 ? "batteryProvinceData" : "batteryCityList"
            const batteryVal = 'batteryProvinceData'
            const cabinetVal = queryData.batteryPointType === 1 ? "cabinetCityData" : "cabinetCityList"

            const statePieFlag = queryData.statePieChartVal !== currentQueryData.statePieChartVal
            const batteryFlag = queryData.batteryCityType !== currentQueryData.batteryCityType
            const cabinetFlag = queryData.batteryPointType !== currentQueryData.batteryPointType

            if (
                !_.isEqual(queryData.dateRange, currentQueryData.dateRange) ||
                !_.isEqual(queryData.city, currentQueryData.city) ||
                !_.isEqual(queryData.merchantId, currentQueryData.merchantId) ||
                (!flexDashboard[statePieVal] && statePieFlag) ||
                (!flexDashboard[batteryVal] && batteryFlag) ||
                (!flexDashboard[cabinetVal] && cabinetFlag)
            ) {
                if (statePieFlag) {
                    dispatch({
                        type: `flexDashboard/${statePieVal}`
                    })
                }
                if (batteryFlag) {
                    dispatch({
                        type: `flexDashboard/${batteryVal}`
                    })
                }
                if (cabinetFlag) {
                    dispatch({
                        type: `flexDashboard/${cabinetVal}`
                    })
                }
            }

        }
    }

    search = (reload) => {
        const { dispatch, queryData } = this.props
        dispatch({
            type: "flexDashboard/queryAll"
        })
    }

    reset = (reload) => {
        const { dispatch, queryData } = this.props
        dispatch({
            type: "flexDashboard/queryAll",
            payload: {
                reset: true
            }
        })
    }

    briefDateChange = ([beginTime, endTime]) => {
        this.getBriefData({ beginTime: beginTime.format('YYYY-MM-DD HH:mm:ss'), endTime: endTime.format('YYYY-MM-DD HH:mm:ss') })
    }
    getBriefData = (queryData) => {
        const briefQueryData = {
            ...this.props.flexDashboard.briefQueryData, ...queryData
        }
        this.props.dispatch({
            type: 'flexDashboard/set',
            payload: { briefQueryData }
        })
        this.props.dispatch({
            type: 'flexDashboard/getBriefData'
        })
    }
    userFeatureCityChange = city => {
        this.getDashBordThird({ city })
    }
    changeUserFeatureTime = ([beginTime, endTime]) => {
        this.getDashBordThird({ beginTime: beginTime.format('YYYY-MM-DD HH:mm:ss'), endTime: endTime.format('YYYY-MM-DD HH:mm:ss') })
    }
    getDashBordThird = (queryData) => {
        const thirdQueryData = {
            ...this.props.flexDashboard.thirdQueryData, ...queryData
        }
        this.props.dispatch({
            type: 'flexDashboard/set',
            payload: { thirdQueryData }
        })
        this.props.dispatch({
            type: 'flexDashboard/getDashBordThird'
        })
    }
    userCityChange = city => {
        this.getUserData({ city })
    }
    briefCityChange = city => {
        this.getBriefData({ city })
    }
    agentChange = agent => {
        const { type, merchantId } = this.props.flexDashboard.agents.find(({ merchantId }) => merchantId === agent)
        this.getBriefData({ type, merchantId })
    }
    changeCurCardIndex = (index) => {
        this.setState({ curCardIndex: index })
    }
    userDataTimeChange = ([beginTime, endTime]) => {
        this.getUserData({ beginTime: beginTime.format('YYYY-MM-DD HH:mm:ss'), endTime: endTime.format('YYYY-MM-DD HH:mm:ss') })
    }
    getUserData = (queryData) => {
        const userQueryData = {
            ...this.props.flexDashboard.userQueryData, ...queryData
        }
        this.props.dispatch({
            type: 'flexDashboard/set',
            payload: { userQueryData }
        })
        this.props.dispatch({
            type: 'flexDashboard/getUserData'
        })
    }

    render() {
        const { curCardIndex } = this.state
        const { flexDashboard, dispatch, loading, queryData, terminal, isAdmin } = this.props
        const { dateRange, city, merchantId, statePieChartVal, batteryCityType, batteryPointType, warningDoc, batteryDepreciation } = queryData
        const {
            cityArr, depotArr, indexPanels, batteryStateData, batteryStateList, batteryCityData, batteryProvinceData,
            batteryCityList, cabinetCityData, cabinetCityList, depreciation, faultBatteryData,
            userOrderCardData, userQueryData, briefData, briefQueryData, citys, agents, depreciationData, thirdQueryData, thirdData, fourthData
        } = flexDashboard
        // const queryAllFlag =
        //     !loading.effects["flexDashboard/indexPanels"] &&
        //     !loading.effects["flexDashboard/getBoxData"] &&
        //     !loading.effects["flexDashboard/userOrderCard"] &&
        //     !loading.effects["flexDashboard/batteryStateData"] &&
        //     !loading.effects["flexDashboard/batteryStateList"] &&
        //     !loading.effects["flexDashboard/batteryProvinceData"] &&
        //     !loading.effects["flexDashboard/batteryCityData"] &&
        //     !loading.effects["flexDashboard/batteryCityList"] &&
        //     !loading.effects["flexDashboard/cabinetCityData"] &&
        //     !loading.effects["flexDashboard/cabinetCityList"] &&
        //     !loading.effects["flexDashboard/depreciation"] &&
        //     !loading.effects["flexDashboard/faultBatteryData"]

        return (
            <div className={classNames("content-inner flexDashboard", classes.root)}>
                <Button style={{ float: 'left' }} onClick={() => this.props.dispatch(routerRedux.push({ pathname: '/dashboard' }))}>切换旧版首页</Button>
                <div className="flex flex_justify_end" style={{ marginBottom: "20px" }}>
                    <div className="flex">
                        <Select placeholder='选择城市' style={{ width: 120, marginRight: 16 }} onChange={this.briefCityChange}>
                            {citys.map(city => <Option value={city}>{city}</Option>)}
                        </Select>
                        <Select placeholder='选择代理商' style={{ width: 120, marginRight: 16 }} onChange={this.agentChange}>
                            {agents.map(agent => <Option value={agent.merchantId} key={agent.merchantId}>{agent.merchantName}</Option>)}
                        </Select>
                        <DateRange
                            defaultRange={[1, 7]}
                            value={briefQueryData.beginTime && briefQueryData.endTime ? [moment(briefQueryData.beginTime), moment(briefQueryData.endTime)] : []}
                            style={styles.dr}
                            onChange={this.briefDateChange}
                        />
                    </div>
                    <div style={{ ...styles.dr, paddingLeft: 0 }}>
                        {
                            cityArr instanceof Array ?
                                <Select style={styles.selectSmall} value={city || ""}
                                    onChange={v => this.changeQueryData({ city: v })}>
                                    {cityArr.map(o => <Option value={o.value}>{o.name}</Option>)}
                                </Select>
                                : null
                        }
                        {
                            (isAdmin === 1 || terminal === 10) && depotArr instanceof Array ?
                                <Select style={styles.select} value={merchantId || ""}
                                    onChange={v => {
                                        let args = { merchantId: v }
                                        depotArr.forEach(item => {
                                            if (item.value === v) {
                                                args["type"] = item.type
                                            }
                                        })
                                        this.changeQueryData(args)
                                    }}>
                                    {depotArr.map(o => <Option value={o.value}
                                        className="overflow_1" title={o.name}>{o.name}</Option>)}
                                </Select>
                                : null
                        }
                    </div>
                    <div>
                        <Button
                            type="primary"
                            style={styles.but}
                            onClick={this.search}
                            icon="search"
                            className="search"
                            loading={loading.effects["flexDashboard/getBriefData"]}
                        >搜索</Button>
                        {/* <Button
                            style={styles.but}
                            onClick={this.reset}
                            icon="sync"
                            className="search"
                            loading={!queryAllFlag}
                        >重置</Button> */}
                    </div>
                </div>
                <div className="marginB2em">
                    <Row gutter={16}>
                        <UserChart
                            data={briefData.dataUser}
                            loading={loading.effects["flexDashboard/getBriefData"]}
                        />
                        <OrderChart
                            data={briefData.dataOrder}
                            loading={loading.effects["flexDashboard/getBriefData"]}
                        />
                        <BatteryChart
                            data={briefData.dataBattery}
                            loading={loading.effects["flexDashboard/getBriefData"]}
                        />
                        <CabinetChart
                            data={briefData.dataCabinet}
                            loading={loading.effects["flexDashboard/getBriefData"]}
                        />
                    </Row>
                </div>

                <div className="marginB2em">
                    <Row gutter={16}>
                        <Col span={12} className={classes.user_order_card_container}>
                            <Card className={classes.cardItem} bodyStyle={{ flex: 1 }} title={
                                <div className={classNames("flex", classes.user_order_card_root)}>
                                    {
                                        userOrderCardData.map((i, index) => <div
                                            className={classNames(
                                                "flex flex_direction_column flex_justify_around",
                                                classes.user_order_card_box,
                                                curCardIndex === index ? classes.user_order_card_box_line : null
                                            )}
                                            key={index}
                                            onClick={() => this.changeCurCardIndex(index)}
                                        >
                                            <div className={classes.user_order_card_name}>{i.title}</div>
                                            <div className={classes.user_order_card_count}>{i.count}</div>
                                            <div>
                                                {
                                                    i.ratioType === 1 ?
                                                        <i className={classNames("iconfont icon-shangshengjiantou1", classes.user_order_card_count_icon_up)}>
                                                            <span
                                                                className={classes.user_order_card_count_percentage}>{i.ratio}&#37;</span>
                                                        </i>
                                                        :
                                                        <i className={classNames("iconfont icon-xiajiangjiantou1", classes.user_order_card_count_icon_down)}>
                                                            <span
                                                                className={classes.user_order_card_count_percentage}>{i.ratio}&#37;</span>
                                                        </i>
                                                }
                                            </div>
                                            <div className={classes.user_order_card_count_desc}>与过去{i.dayCount}天相比</div>
                                        </div>)
                                    }
                                </div>
                            }>
                                <div className={classes.cardbody}>
                                    <div style={{ flex: 1 }}>
                                        {
                                            curCardIndex === 0 ?
                                                <ContrastBrokenLineChart
                                                    queryData={userQueryData}
                                                    loading={loading.effects["flexDashboard/getUserData"]}
                                                    data={userOrderCardData[0]}
                                                    dispatch={dispatch}
                                                    queryApiName="flexDashboard/getUserData"
                                                />
                                                : curCardIndex === 1 ?
                                                    <BrokenLineChart
                                                        queryData={userQueryData}
                                                        loading={loading.effects["flexDashboard/getUserData"]}
                                                        data={userOrderCardData[1]}
                                                        dispatch={dispatch}
                                                        queryApiName="flexDashboard/getUserData"
                                                    />
                                                    : null
                                        }
                                    </div>
                                    <div className={classes.filter}>
                                        <div>
                                            <Select placeholder='选择城市' style={{ width: 120, marginRight: 16 }} onChange={this.userCityChange}>
                                                {citys.map(city => <Option value={city}>{city}</Option>)}
                                            </Select>
                                            {/* <CitySelect style={{ width: 100, marginRight: 20 }} placeholder={'选择城市'} /> */}
                                            {/* <Radio.Group value={batteryCityType} onChange={this.changeBatteryCityType} style={{ marginRight: 20 }}>
                                                <Radio.Button value={1}>7天</Radio.Button>
                                                <Radio.Button value={2}>30天</Radio.Button>
                                                <Radio.Button value={3}>全部</Radio.Button>
                                            </Radio.Group>
                                            <DatePicker.RangePicker onChange={this.userDataTimeChange} value={[userQueryData.beginTime ? moment(userQueryData.beginTime) : '', userQueryData.endTime ? moment(userQueryData.endTime) : '']} /> */}
                                            <DateRange
                                                defaultRange={[7, 30, 0]}
                                                value={userQueryData.beginTime && userQueryData.endTime ? [moment(userQueryData.beginTime), moment(userQueryData.endTime)] : []}
                                                style={{ display: 'inline-block' }}
                                                onChange={this.userDataTimeChange}
                                            />
                                        </div>
                                        {/* <span className={classes.fill_report}>完整报告 ></span> */}
                                    </div>
                                </div>
                            </Card>
                        </Col>
                        <Col span={12} className={classes.user_order_card_container}>
                            <Row gutter={16}>
                                <Col span={12} className={classes.user_order_card_container}>
                                    <Card className={classes.cardItem} bodyStyle={{ flex: 1, height: '100%' }}>
                                        <div className={classes.cardbody}>
                                            <div style={{ flex: 1, height: '100%' }}>
                                                <UserFeatureChart
                                                    data={thirdData}
                                                    loading={loading.effects["flexDashboard/getDashBordThird"]} />
                                            </div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <Select placeholder='选择城市' style={{ width: 120, marginRight: 16 }} onChange={this.userFeatureCityChange}>
                                                    {citys.map(city => <Option value={city}>{city}</Option>)}
                                                </Select>
                                                <DateRange
                                                    isShowPicker={false}
                                                    defaultRange={[7, 30, 90, 365]}
                                                    value={thirdQueryData.beginTime && thirdQueryData.endTime ? [moment(thirdQueryData.beginTime), moment(thirdQueryData.endTime)] : []}
                                                    style={styles.dr}
                                                    onChange={this.changeUserFeatureTime}
                                                />
                                            </div>
                                        </div>
                                    </Card>
                                </Col>
                                <Col span={12} className={classes.user_order_card_container}>
                                    <Card className={cass(classes.cardItem, classes.user_feature_head)} bodyStyle={{ flex: 1 }}
                                        title={
                                            <div className={classes.filter}>
                                                <div style={{ marginRight: "10px" }}>预警/工单</div>
                                                <div>
                                                    <Radio.Group value={warningDoc} onChange={this.changeWarningDoc}
                                                        style={{ marginBottom: "20px" }}>
                                                        <Radio.Button value={1}>工单</Radio.Button>
                                                        <Radio.Button value={2}>预警</Radio.Button>
                                                    </Radio.Group>
                                                </div>
                                            </div>
                                        }>
                                        <WorkOrderChart loading={loading.effects["flexDashboard/getDashBordFourth"]} data={warningDoc === 1 ? fourthData.doc : fourthData.warning} />
                                    </Card>
                                </Col>
                            </Row>
                        </Col>
                        <Col span={12}>
                            <Card className={classes.cardItem} bodyStyle={{ flex: 1 }} title={
                                <div className={classes.filter}>
                                    <div style={{ marginRight: "10px" }}>电池地理分布</div>
                                    <div>
                                        <Radio.Group value={batteryCityType} onChange={this.changeBatteryCityType}
                                            style={{ marginBottom: "20px" }}>
                                            <Radio.Button value={1}>站点</Radio.Button>
                                            <Radio.Button value={2}>电池</Radio.Button>
                                        </Radio.Group>
                                    </div>
                                </div>
                            }>
                                <div style={styles.cardBody}>
                                    {
                                        batteryCityType === 1 ?
                                            <MapPointChart
                                                queryData={[]}
                                                loading={loading.effects["flexDashboard/cabinetCityData"]}
                                                data={cabinetCityData}
                                                dispatch={dispatch}
                                            />
                                            : batteryCityType === 2 ?
                                                <MapChart
                                                    queryData={[]}
                                                    loading={loading.effects["flexDashboard/batteryCityData"]}
                                                    cityData={batteryCityData}
                                                    provinceData={batteryProvinceData}
                                                    dispatch={dispatch}
                                                />
                                                : null
                                    }
                                </div>
                            </Card>
                        </Col>

                        {/* <Col span={12}>
                            <Card className={classes.cardItem} bodyStyle={{ flex: 1 }} title={
                                <div className="flex">
                                    <div style={{ marginRight: "10px" }}>机柜地理分布</div>
                                    <div>
                                        <Radio.Group value={batteryPointType} onChange={this.changeBatteryPointType}>
                                            <Radio.Button value={1}>地图</Radio.Button>
                                            <Radio.Button value={2}>列表</Radio.Button>
                                        </Radio.Group>
                                    </div>
                                </div>
                            }>
                                <div style={styles.cardBody}>
                                    {
                                        batteryPointType === 1 ?
                                            <MapPointChart
                                                queryData={[]}
                                                loading={loading.effects["flexDashboard/cabinetCityData"]}
                                                data={cabinetCityData}
                                                dispatch={dispatch}
                                            />
                                            : batteryPointType === 2 ?
                                                <GeographyTable
                                                    queryData={[]}
                                                    loading={loading.effects["flexDashboard/cabinetCityList"]}
                                                    data={cabinetCityList}
                                                    dispatch={dispatch}
                                                />
                                                : null
                                    }
                                </div>
                            </Card>
                        </Col> */}

                        <Col span={12}>
                            <Card className={classes.cardItem} bodyStyle={{ flex: 1 }} title={
                                <div className={classes.filter}>
                                    <div style={{ marginRight: "10px" }}>电池折旧分布</div>
                                    <div>
                                        <Radio.Group value={batteryDepreciation}
                                            style={{ marginBottom: "20px" }}>
                                            <Radio.Button value={1}>电池</Radio.Button>
                                            {/* <Radio.Button value={2}>换电柜</Radio.Button> */}
                                        </Radio.Group>
                                    </div>
                                </div>
                            }>
                                <div style={styles.cardBody}>
                                    {
                                        depreciationData ?
                                            <PieChart queryData={[]}
                                                loading={loading.effects["flexDashboard/getDepreciation"]}
                                                data={depreciationData} />
                                            : null
                                    }
                                </div>
                            </Card>
                        </Col>
                        {/* <Col span={24}>
                            <Card className={classes.cardItem} bodyStyle={{ flex: 1 }} title={
                                <div>
                                    <div style={{ marginRight: "10px" }}>故障电池趋势</div>
                                </div>
                            }>
                                <div style={styles.cardBody}>
                                    {
                                        faultBatteryData ?
                                            <BrokenLineChart
                                                queryData={queryData}
                                                loading={loading.effects["flexDashboard/faultBatteryData"]}
                                                data={faultBatteryData}
                                                queryApiName="flexDashboard/faultBatteryData"
                                                dispatch={dispatch} />
                                            : null
                                    }
                                </div>
                            </Card>
                        </Col> */}
                    </Row>
                </div>

            </div>
        )
    }
}

FlexDashboard.propTypes = {
    flexDashboard: PropTypes.object
}

export default connect(({ loading, flexDashboard, app }) => ({
    loading,
    flexDashboard,
    queryData: flexDashboard.queryData,
    productId: app.productId,
    user: app.user,
    terminal: app.terminal,
    isAdmin: app.isAdmin,
    productName: app.productName
}))(FlexDashboard)

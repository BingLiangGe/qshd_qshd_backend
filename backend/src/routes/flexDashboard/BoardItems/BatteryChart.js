/**
 * @Description: 首页柱状图和格子看板
 * @author pdl
 * @date 2020/5/9
 */

import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Card, Col, Icon, message, Row, Spin, Tooltip } from "antd"
import Echart from "@/components/charts/echart"
import NoData from "@/components/charts/noData"
import shouldComponentUpdate from '@/components/decorator/shouldComponentUpdate'
import classNames from "classnames"
import classes from "./index.less"


const boardItems = [
    // { key: "validBattery", desc: "流通电池数" },
    { key: "validBatteryRatio", desc: "流通电池数同比" },
    { key: "allBattery", desc: "累计电池总数" },
    { key: "enableBattery", desc: "可用电池数" },
    { key: "faultBattery", desc: "故障电池数" },
    { key: "loseBattery", desc: "累计丢失电池数" },
    { key: "logoutBattery", desc: "累计注销电池数" },
]

@shouldComponentUpdate
class Index extends Component {
    constructor(props) {
        super(props)
        this.state = {
            maskVisible: false
        }
    }

    option = (args) => {
        return {
            // title: {
            //     text: `近${this.state.chartVal}天总租金用户数`
            // },
            tooltip: {
                trigger: 'axis',
                axisPointer: {            // 坐标轴指示器，坐标轴触发有效
                    type: 'shadow'        // 默认为直线，可选为：'line' | 'shadow'
                },
                formatter: (params, ticket, callback) => {
                    let itemStr = ""
                    itemStr += `<div>
                        <div>${params[0].name}</div>`
                    params.forEach((item, index) => {
                        itemStr += `<div>
                        ${item.marker}${item.seriesName}: ${item.value}
                    </div>`
                    })
                    itemStr += `</div>`
                    return itemStr
                }
            },
            // legend: {
            //     data: args.legendData,
            //     selected: args.selected
            // },
            // grid: {
            //     top: "10%",
            //     left: "0%",
            //     right: "0%",
            //     bottom: "0%",
            //     containLabel: true
            // },
            xAxis: [
                {
                    type: 'category',
                    data: args.validBatteryList.map(({time}) => time).reverse(),
                    show: false,
                    splitLine: false
                }
            ],
            yAxis: [
                {
                    type: 'value',
                    show: false
                }
            ],
            series: [
                {
                    name: '流通电池数',
                    type: 'bar',
                    data: args.validBatteryList.map(({count}) => count).reverse()
                }
            ]
        }
    }

    toggleMask = () => {
        const { maskVisible } = this.state
        this.setState({
            maskVisible: !maskVisible
        })
    }

    render() {
        const { data, loading } = this.props
        const { maskVisible } = this.state
        const style = { height: "80px" }
        let option = null
        if (data) {
            option = this.option(data)
        }
        const countShake = {
            count: Math.floor(Math.random() * 10) + "%",
            shake: Math.random() * 10 < 5
        }
        if (!data) {
            return null
        }
        return (
            <Col className="gutter-row" xs={12} sm={12} md={12} lg={6} className={classes.root}>
                <Spin spinning={loading}>
                    <Card>
                        <Icon type="appstore" className={classes.btnIcon} onClick={this.toggleMask}/>
                        {
                            maskVisible ?
                                <div className={classes.mask_box}>
                                    <i className={classNames("iconfont icon-shanchu2", classes.mask_close_btn)}
                                       onClick={this.toggleMask}></i>
                                    <Row className={classes.mask_items_box}>
                                        {
                                            boardItems.map(i =>
                                                <Col span={8} className={classes.mask_items}>
                                                    <div
                                                        className={classNames("flex flex_direction_column flex_justify_center", classes.mask_content)}>
                                                        <div className={classes.mask_content_main}>{data[i.key]}</div>
                                                        <div className={classes.mask_content_desc}>{i.desc}</div>
                                                    </div>
                                                </Col>
                                            )
                                        }
                                        {/* <Col span={8} className={classes.mask_items}>
                                            <div
                                                className={classNames("flex flex_direction_column flex_justify_center", classes.mask_content)}>
                                                <a onClick={() => message.warning("暂无更多")}>更多>>></a>
                                            </div>
                                        </Col> */}
                                    </Row>
                                </div>
                                : null
                        }
                        <div className={classNames("flex flex_direction_column", classes.cardBody)}>
                            <div className="flex_1 flex flex_direction_column">
                                <div className={classes.boardDesc}>
                                    <span>流通电池数</span>
                                    {/* <Tooltip
                                        title={
                                            <div>
                                                彭昱畅玩“抽二条”
                                                5月8日,《向往的生活》第四季第一期播出,彭昱畅在节目中和嘉宾玩“抽二条(用两根手指抽对方手臂)”,钢铁直的他竟然对女嘉宾狠狠...
                                            </div>
                                        }
                                    >
                                        <Icon type="question-circle-o" className={classes.boardDescTips}/>
                                    </Tooltip> */}
                                </div>
                                <div className={classes.boardCount}>
                                    <span>{data.validBattery}</span>
                                    {/* <i
                                        className={classNames("iconfont", classes.boardCountShakeIcon, data.validBatteryRatioType ? "icon-xiajiangjiantou" : "icon-shangshengjiantou")}
                                        style={{
                                            color: countShake.shake ? "#F44336" : "#55B359"
                                        }}>
                                        <span className={classes.boardCountShakeText}>{data.validBatteryRatio}%</span>
                                    </i> */}
                                </div>
                            </div>
                            {/* {
                                option ?
                                    <Echart option={option} style={style}/> :
                                    loading ? null :
                                        <NoData styles={{ padding: 0 }}/>
                            } */}
                        </div>
                    </Card>
                </Spin>
            </Col>
        )
    }
}

Index.propTypes = {
    queryData: PropTypes.object,
    boardData: PropTypes.array
}

Index.defaultProps = {
    queryData: {},
    boardData: null
}

export default Index
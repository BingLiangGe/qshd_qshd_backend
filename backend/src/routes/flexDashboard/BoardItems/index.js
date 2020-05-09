/**
 * @Description: 首页柱状图看板
 * @author pdl
 * @date 2020/5/9
 */

import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Card, Col, Icon, Radio, Row, Spin, Tooltip } from "antd"
import Echart from "@/components/charts/echart"
import NoData from "@/components/charts/noData"
import shouldComponentUpdate from '@/components/decorator/shouldComponentUpdate'
import classNames from "classnames"
import classes from "./index.less"


@shouldComponentUpdate
class Index extends Component {
    constructor(props) {
        super(props)
        this.state = {}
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
            grid: {
                top: "10%",
                left: "0%",
                right: "0%",
                bottom: "0%",
                containLabel: true
            },
            xAxis: [
                {
                    type: 'category',
                    data: args.xAxisData,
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
            series: args.seriesData
        }
    }

    render() {
        const { boardData, loading } = this.props
        const style = { height: "80px" }
        let option = null
        if (boardData && boardData.legendData && boardData.seriesData && boardData.selected) {
            option = this.option(boardData)
            console.log(option)
        }
        const countShake = {
            count: Math.floor(Math.random() * 10) + "%",
            shake: Math.random() * 10 < 5
        }

        return (
            <Col className="gutter-row" xs={12} sm={12} md={12} lg={6} className={classes.root}>
                <Spin spinning={loading}>
                    <Card>
                        <Icon type="appstore" className={classes.btnIcon}/>
                        <div className={classNames("flex flex_direction_column", classes.cardBody)}>
                            <div className="flex_1 flex flex_direction_column">
                                <div className={classes.boardDesc}>
                                    <span>在租用户数</span>
                                    <Tooltip
                                        title={
                                            <div>
                                                彭昱畅玩“抽二条”
                                                5月8日,《向往的生活》第四季第一期播出,彭昱畅在节目中和嘉宾玩“抽二条(用两根手指抽对方手臂)”,钢铁直的他竟然对女嘉宾狠狠...
                                            </div>
                                        }
                                    >
                                        <Icon type="question-circle-o" className={classes.boardDescTips}/>
                                    </Tooltip>
                                </div>
                                <div className={classes.boardCount}>
                                    <span>192,008</span>
                                    <i
                                        className={classNames("iconfont", classes.boardCountShakeIcon, countShake.shake ? "icon-xiajiangjiantou" : "icon-shangshengjiantou")}
                                        style={{
                                            color: countShake.shake ? "#F44336" : "#55B359"
                                        }}>
                                        <span className={classes.boardCountShakeText}>{countShake.count}</span>
                                    </i>
                                </div>
                            </div>
                            {
                                option ?
                                    <Echart option={option} style={style}/> :
                                    loading ? null :
                                        <NoData styles={{ padding: 0 }}/>
                            }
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
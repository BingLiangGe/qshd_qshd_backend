/**
 * @author Peng
 */

import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Input, Select, Row, Col, Button } from "antd"
import { Link } from 'dva/router'
import DateRange, { dayToMoment } from "../dateRange"
import FilterBottons from "../FilterBottons"
import _ from 'lodash'
import StreetSelect from '../areaSelect'
import ProvinceSelect from '../provinceSelect'
import Export from '../export'

const styles = {
    searchBox: {
        padding: '1em',
        paddingBottom: "0",
        borderRadius: '6px'
    },
    select: {
        width: '100%'
    },
    dr: {
        display: 'inline-block',
        paddingLeft: '1em',
        paddingRight: '1em'
    },
    s: {
        textAlign: "right"
    },
    marginBottom1em: {
        marginBottom: "0.8em"
    },
    searchArg: {
        width: '100%',
        padding: "0 1em"
    }
}

/**
 * 通用列表页头部搜索组件
 *
 * @params headerContainer 最上面的返回按钮, 不传不显示
 * @Params searchInput 左边基础搜索, 不传不显示
 * @Params searchDateRange 中间时间筛选, 不传不显示
 * @Params searchButtons 右边搜索按钮, 不传不显示
 * @Params exportObj 导出按钮, 不传不显示
 * @Params workStatusList 另外的选择器筛选, 不传不显示
 * @Params children 额外增加的, 不传不显示
 *
 /// example start ///
 import { keyInputChange } from "@/utils/util"
 import FillterComponent from "@/components/pages/FillterComponent"


 <div className="filterPageMain">
 {
        cityMsg && (cityMsg.length > 1) ?
            <FillterComponent
                ref={ref => this.fillterComponentRef = ref}
                headerContainer={{
                    title: "xxx列表",
                    url: "/wxList",
                    btnName: "返回列表"
                }}
                searchInput={{
                    options,
                    key,
                    placeholder: "请输入信息",
                    onSelectChange: (e, that) => {},
                    onInputChange: (e, that) => { that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) }) }
                }}
                searchDateRange={{
                    dateRange,
                    defaultRange,
                    dateChange: (e, that) => {}
                }}
                searchButtons={{
                    searchCallBack: this.props.query,
                    resetCallBack: (state)=> {},
                    beginParamName: "begin",
                    endParamName: "end"
                }}
                exportObj={{ columns, exportTitle, tableDisplay, ids: keys }}
                workStatusList={[
                    {
                        key: "msgStatus",
                        options: workStatus,
                        initKey: "",
                    },
                    {
                        key: "warningType",
                        options: cityMsg,
                        initKey: "",
                    },
                    {
                        key: "provinceSelector",
                        initKey: "",
                    },
                    {
                        key: "streetSelector",
                        initKey: "",
                    },
                    {
                        key: "customSelector",
                        options: timeTypeOptions,
                        initKey: "",
                        getParams: (content) => {
                            return {
                                rentalTimeMin: Number(content.split("-")[0]) || "",
                                entalTimeMax: Number(content.split("-")[1]) || "",
                            }
                        }
                    },
                ]}
                otherParams={{ type: workStatusKey }}
            >
                <div>text</div>
            </FillterComponent>
            : null
    }
 </div>

 /// example end ///
 */
class FillterComponent extends Component {
    constructor(props) {
        super(props)
        this.state = {
            key: "",
            keyWord: "",
            options: [],
            placeholder: "输入关键字",
            defaultRange: [ 1, 7, 30, 0 ],
            dateRange: dayToMoment(0),
            workStatusList: [],
            columns: [],
            exportTitle: "",
            tableDisplay: "",
            ids: [],
            otherParams: {}
        }
    }

    componentWillMount() {
        this.initState(this.props, 1)
    }

    componentWillReceiveProps(nextProps) {
        const { otherParams, exportTitle } = this.state
        if (((typeof otherParams === "object" && !Object.keys(otherParams).length) && (typeof nextProps.otherParams === "object" && Object.keys(nextProps.otherParams).length))
            || !_.isEqual(nextProps.otherParams, this.props.otherParams)) {
            this.setState({
                otherParams: nextProps.otherParams
            })
        }
        // if (!_.isEqual(nextProps, this.props)) {
        //     this.initState(nextProps)
        // }
        if (!_.isEqual(nextProps.exportObj, this.props.exportObj)) {
            this.exportComponent.changeSelectedKeys(undefined)
            this.setState({
                columns: nextProps.exportObj.columns
            })
        }
    }

    initState(arg, mounte) {
        const { searchInput, searchDateRange, searchButtons, exportObj, workStatusList, otherParams } = arg
        let obj = {
            ...this.state,
            ...searchInput,
            ...searchDateRange,
            ...searchButtons,
            ...exportObj,
            workStatusList,
            otherParams
        }
        if (mounte) {
            if (workStatusList && workStatusList.length) {
                workStatusList.forEach(item => {
                    if (item && item.key) {
                        obj[item.key] = ""
                    }
                })
            }
        }
        if (searchInput && searchInput.keyWord) {
            const key = Object.keys(searchInput.keyWord)[0]
            const keyWord = Object.values(searchInput.keyWord)[0]
            obj = { ...obj, key, keyWord }
        }
        this.initStateParam = Object.assign({}, obj, { key: searchInput ? searchInput.key : null, keyWord: "" })
        this.setState(obj)
    }

    onSelectChange = v => this.setState({ key: v, keyWord: undefined })

    onInputChange = e => this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })

    dateChange = dateRange => this.setState({ dateRange })

    getQueryData(reload, params) {
        const { key, keyWord, dateRange, otherParams } = this.state
        const { workStatusList, searchDateRange, searchButtons } = this.props
        let msg = {
            random: reload === 1 ? Math.random() : undefined

        }
        if (keyWord && keyWord.length) {
            msg = { ...msg, [key]: keyWord }
        }
        if (searchDateRange) {
            if (dateRange && dateRange[0] && dateRange[1]) {
                msg = {
                    ...msg, ...{
                        [searchButtons.beginParamName || "beginTime"]: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
                        [searchButtons.endParamName || "endTime"]: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : ''
                    }
                }
            }
        }
        if (workStatusList && workStatusList.length) {
            workStatusList.forEach((item, index) => {
                if (item) {
                    if (item.key === "streetSelector") {
                        const values = this.area && this.area.getValue()
                        if (values && values.length) {
                            const province = values[0]
                            const city = values.length > 1 && values[1]
                            const area = values.length > 2 && values[2]
                            msg = { ...msg, province, city, area }
                        }
                    }
                    if (item.key === "provinceSelector") {
                        const values = this.provinceArea && this.provinceArea.state.labels
                        if (values && values.length) {
                            const province = values[0]
                            const city = values.length > 1 && values[1]
                            msg = { ...msg, province, city }
                        }
                    } else if (item.key === "customSelector") {
                        const customParams = item.getParams instanceof Function && item.getParams(this.state[item.key])
                        if (customParams instanceof Object) {
                            msg = { ...msg, ...customParams }
                        }
                    } else {
                        msg[item.key] = this.state[item.key]
                    }
                }
            })
        }
        if (typeof otherParams === "object" && Object.keys(otherParams).length) {
            Object.keys(otherParams).forEach(item => {
                msg = { ...msg, [item]: otherParams[item] }
            })
        }
        if (typeof params === "object") {
            msg = { ...msg, ...params }
        }
        return msg
    }

    search = (reload, params) => {
        const data = this.getQueryData(reload, params)
        this.props.searchButtons.searchCallBack(data)
    }

    reset = () => {
        const { searchInput, searchDateRange, workStatusList, searchButtons } = this.props
        // let statusObj = {}
        // if (workStatusList && workStatusList.length) {
        //     workStatusList.forEach((item, index) => {
        //         if (item) {
        //             statusObj[item.key] = ""
        //         }
        //     })
        // }
        // let dateRangeObj = {}
        // if (searchDateRange) {
        //     if (searchDateRange.dateRange) {
        //         dateRangeObj["dateRange"] = searchDateRange.dateRange
        //     } else {
        //         dateRangeObj["dateRange"] = dayToMoment(0)
        //     }
        // }
        if (this.area) {
            this.area.setValue([], "")
        }
        if (this.provinceArea) {
            this.provinceArea.setValue([], "")
        }
        if (this.initStateParam) {
            this.setState((prevState) => {
                return this.initStateParam
            }, () => {
                this.search()
            })
        }
        // this.setState({
        //     key: (searchInput && searchInput.key) ? searchInput.key : null,
        //     keyWord: undefined,
        //     ...dateRangeObj,
        //     ...statusObj
        // }, this.search);
        if (searchButtons.resetCallBack instanceof Function) {
            searchButtons.resetCallBack(this.state)
        }
    }

    render() {
        const { searchInput, searchDateRange, searchButtons, headerContainer, children, searchLoading = false, resetLoading = false, refreshLoading = false } = this.props
        const {
            key, options, keyWord, placeholder, defaultRange,
            dateRange, columns, exportTitle, tableDisplay, ids,
            workStatusList
        } = this.state

        return (
            <div>
                {
                    headerContainer ?
                        <Row type="flex" justify="space-between">
                            {
                                headerContainer.title ?
                                    <Col>{ headerContainer.title }</Col>
                                    : null
                            }

                            {
                                headerContainer.showButton ?
                                    <Col>
                                        {
                                            headerContainer.url ?
                                                <Link
                                                    to={ headerContainer.url }><Button>{ headerContainer.btnName || "返回列表" }</Button></Link>
                                                :
                                                <Button style={ styles.back }
                                                        onClick={ () => window.history.back() }>{ headerContainer.btnName || "返回列表" }</Button>
                                        }
                                    </Col>
                                    : null
                            }

                        </Row>
                        : null
                }
                <Row style={ styles.searchBox } gutter={ 8 }>
                    <Col xs={ 24 } sm={ 10 } md={ 10 } lg={ 6 }
                         style={ options && options.length ? styles.marginBottom1em : null }>
                        {
                            options && options.length ?
                                <Row gutter={ 8 }>
                                    <Col span={ 9 }>
                                        <Select style={ styles.select } value={ key }
                                                onChange={ (v) => typeof searchInput.onSelectChange === "function" ? searchInput.onSelectChange(v, this) : this.onSelectChange(v) }>
                                            { options.map(o => <Option value={ o.value }>{ o.name }</Option>) }
                                        </Select>
                                    </Col>
                                    <Col span={ 15 }>
                                        <Input
                                            onPressEnter={ this.search }
                                            placeholder={ placeholder }
                                            value={ keyWord }
                                            onChange={ (v) => typeof searchInput.onInputChange === "function" ? searchInput.onInputChange(v, this) : this.onInputChange(v) }
                                        />
                                    </Col>
                                </Row>
                                : null
                        }
                    </Col>

                    <Col xs={ searchDateRange ? 24 : 0 } sm={ searchDateRange ? 14 : 0 } md={ 14 } lg={ 10 }
                         style={ searchDateRange ? styles.marginBottom1em : null }>
                        {
                            searchDateRange ?
                                <DateRange
                                    defaultRange={ defaultRange }
                                    value={ dateRange }
                                    pickerStyle={ { width: "100%", marginLeft: "0" } }
                                    styleType={ 1 }
                                    onChange={ (v) => typeof searchDateRange.dateChange === "function" ? searchDateRange.dateChange(v, this) : this.dateChange(v) }
                                />
                                : null
                        }
                    </Col>

                    <Col xs={ 24 } sm={ searchDateRange ? 24 : 14 } md={ 12 } lg={ 8 } style={ {
                        ...styles.marginBottom1em,
                        textAlign: window.innerWidth >= 1200 || (!searchDateRange && window.innerWidth >= 768) ? "right" : "left"
                    } }>
                        {
                            searchButtons ?
                                <FilterBottons
                                    search={ this.search }
                                    reset={ this.reset }
                                    searchLoading={searchLoading} resetLoading={resetLoading} refreshLoading={refreshLoading}
                                />
                                : null
                        }
                    </Col>

                </Row>
                <Row style={ styles.searchArg } type="flex" justify="space-between">

                    {
                        workStatusList && workStatusList.length && workStatusList[0] ?
                            <Col xs={ 24 } sm={ 24 } md={ 16 } lg={ 19 }>
                                <Row gutter={ 8 }>
                                    {
                                        workStatusList.map(item => {
                                            if (!item) {
                                                return null
                                            }
                                            if (item.key === "streetSelector") {
                                                return (
                                                    <Col xs={ 12 } sm={ 8 } md={ 6 } lg={ 4 }
                                                         style={ styles.marginBottom1em }>
                                                        <StreetSelect
                                                            ref={ d => this.area = d }
                                                            placeholder={ item.placeholder || "请选择所属行政区" }
                                                        />
                                                    </Col>
                                                )
                                            } else if (item.key === "provinceSelector") {
                                                return (
                                                    <Col xs={ 10 } sm={ 8 } md={ 6 } lg={ 4 }
                                                         style={ styles.marginBottom1em }>
                                                        <ProvinceSelect
                                                            placeholder="请选择所属省市区"
                                                            ref={ d => this.provinceArea = d }
                                                        />
                                                    </Col>
                                                )
                                            } else {
                                                return (
                                                    <Col xs={ 8 } sm={ 8 } md={ 6 } lg={ 4 }
                                                         style={ styles.marginBottom1em }>
                                                        <Select style={ styles.select } value={ this.state[item.key] }
                                                                onChange={ v => this.setState({ [item.key]: v }) }>
                                                            { (item.options || []).map(o =>
                                                                <Option
                                                                    value={ o.value }
                                                                    title={ o.name }
                                                                    style={ {
                                                                        overflow: "hidden",
                                                                        textOverflow: "ellipsis",
                                                                        whiteSpace: "nowrap"
                                                                    } }
                                                                >{ o.name }</Option>
                                                            ) }
                                                        </Select>
                                                    </Col>
                                                )
                                            }
                                        })
                                    }
                                </Row>
                            </Col>
                            : null
                    }

                    {
                        columns.length && exportTitle ?
                            <Col xs={ 24 } sm={ 24 } md={ 8 } lg={ 5 } style={ {
                                ...styles.marginBottom1em,
                                textAlign: window.innerWidth >= 992 && workStatusList && workStatusList.length ? "right" : "left"
                            } }>
                                <Export
                                    ref={ ref => this.exportComponent = ref }
                                    columns={ columns }
                                    title={ exportTitle }
                                    queryData={ this.getQueryData() }
                                    tableDisplay={ tableDisplay }
                                    ids={ ids }
                                />
                            </Col>
                            : null
                    }

                </Row>
                { children }
            </div>
        )
    }
}

FillterComponent.propTypes = {}

export default FillterComponent

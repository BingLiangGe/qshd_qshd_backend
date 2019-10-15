/**
 * Created by C:\Users\admin on 2019/09/09.
 */

import React, { Component } from 'react'
import { Button, Modal, message, Row, Col } from 'antd'
import Pc from "../../components/permissionControl"
import Export from '../../components/export'
import { columns } from './table'
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '用户名', value: 'userName' },
    { name: '用户ID', value: 'userId' }
]

export const workStatus = [
    { name: '类型', value: '' },
    { name: '注册', value: 1 },
    { name: '实名认证', value: 2 },
    { name: '押金充值', value: 3 },
    { name: '月卡充值', value: 4 },
    { name: '登录打卡', value: 5 },
    { name: '老带新', value: 6 },
    { name: '断租', value: 7 },
    { name: '超租', value: 8 },
    { name: '丢失', value: 9 },
    { name: '黑名单', value: 10 },
    { name: '积分过期', value: 11 },
    { name: '退租金', value: 12 },
    { name: '手动黑名单', value: 13 },
    { name: '退押金', value: 14 },
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'userName'
        }
    }

    search = (reload, params) => {
        // 重新获取数据
        this.fillterComponentRef && this.fillterComponentRef.search(reload, params)
    }

    render() {
        const { key, workStatusKey, modalVisible } = this.state
        const { keys, exportTitle, integralRecords: { tableDisplay } } = this.props
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                        onInputChange: (e, that) => {
                            that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) })
                        }
                    }}
                    searchDateRange={{
                        defaultRange: [7, 30, 0]
                    }}
                    searchButtons={{
                        searchCallBack: this.props.query,
                        beginParamName: "startTime"
                    }}
                    workStatusList={[
                        {
                            key: "strategyKey",
                            options: workStatus,
                            initKey: ""
                        }
                    ]}
                >
                </FillterComponent>
            </div>
        )
    }
}

export default IndexFilter

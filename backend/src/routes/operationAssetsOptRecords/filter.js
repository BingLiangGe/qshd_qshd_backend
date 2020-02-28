/**
 * Created by C:\Users\CH_Wang on 2018/11/19.
 */

import React, { Component } from 'react'
import { columns } from './table'
import FillterComponent from "@/components/pages/FillterComponent"

export const options = [
    { name: "姓名", value: "dmsUserName" },
    { name: '站点名称', value: 'name' },
    { name: '用户名', value: 'userName' },
    { name: '当前位置', value: 'location' }
]

export const workStatus = [
    { name: '设备状态', value: '' },
    { name: '已启用', value: 0 },
    { name: '已禁用', value: 1 },
    { name: '开空仓', value: 4 },
    { name: '启用舱门且开启充电', value: 5 },
    { name: '禁用舱门且关闭充电', value: 6 },
    { name: '开启充电', value: 7 },
    { name: '关闭充电', value: 8 },
    { name: '取电池', value: 9 },
    { name: '密码申请', value: 10 },
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'dmsUserName'
        }
    }

    render() {
        const { key } = this.state
        const { keys, exportTitle, keyWord, faultRecord: { tableDisplay } } = this.props
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                        keyWord
                    }}
                    searchDateRange={{}}
                    searchButtons={{ searchCallBack: this.props.query }}
                    exportObj={{ columns, exportTitle, tableDisplay, ids: keys }}
                    workStatusList={[
                        {
                            key: "type",
                            options: workStatus,
                            initKey: ""
                        }
                    ]}
                />
            </div>
        )
    }
}

export default IndexFilter

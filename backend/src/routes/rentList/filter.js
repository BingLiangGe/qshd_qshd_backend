/**
 * Created by lcchen on 2018/08/20.
 */

import React, { Component } from 'react'
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"
import { columns } from "./table"


export const options = [
    { name: '订单号', value: 'orderNo' },
    { name: '用户ID', value: 'userId' },
    { name: '用户呢称', value: 'userName' }
    // { name: '用户手机号', value: 'userMobile' },
]

export const workStatus = [
    { name: '服务类型', value: '' },
    { name: '单电', value: 0 },
    { name: '双电', value: 1 }
]


class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'orderNo'
        }
    }

    render() {
        const { key } = this.state
        const { keys, exportTitle, rentList: { tableDisplay } } = this.props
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
                    searchDateRange={{}}
                    searchButtons={{ searchCallBack: this.props.query, beginParamName: "startTime" }}
                    exportObj={{ columns, exportTitle, tableDisplay, ids: keys }}
                    workStatusList={[
                        {
                            key: "serviceType",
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

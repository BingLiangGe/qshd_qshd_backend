/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import React, { Component } from 'react'
import FillterComponent from "@/components/pages/FillterComponent"
import { columns } from "./detailTable"


export const options = [
    { name: '用户ID', value: 'userId' }
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'userId'
        }
    }

    render() {
        const { key } = this.state
        const { keys, exportTitle, stationMasterList: { tableDisplayDetail }, radioType, paramsId } = this.props
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key
                    }}
                    searchDateRange={{}}
                    searchButtons={{ searchCallBack: this.props.query }}
                    exportObj={{ columns, exportTitle, tableDisplay: [], ids: keys }}
                    otherParams={{ type: radioType, inviterId: paramsId }}
                />
            </div>
        )
    }
}

export default IndexFilter

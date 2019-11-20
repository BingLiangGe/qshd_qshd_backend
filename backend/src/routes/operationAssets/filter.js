/**
 * Created by C:\Users\admin on 2019/11/20.
 */

import React, { Component } from 'react'
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '姓名', value: 'userName' },
    { name: '手机号码', value: 'mobile' }
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'userName'
        }
    }

    render() {
        const { key } = this.state
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key
                    }}
                    searchButtons={{ searchCallBack: this.props.query }}
                >
                </FillterComponent>
            </div>
        )
    }
}

export default IndexFilter

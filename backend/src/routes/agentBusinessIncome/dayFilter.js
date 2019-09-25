import React, { Component } from 'react'
import { connect } from 'dva'
import FillterComponent from "@/components/pages/FillterComponent"
import { keyInputChange } from "@/utils/util"
import moment from "moment"
import { columns } from "./dayTable"


const options = [
    { name: '用户ID', value: 'userId' },
    { name: '用户昵称', value: 'userName' }
]

@connect(({ app }) => ({ user: app.user }))
class Filter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'userId'
        }
    }

    render() {
        const { key } = this.state
        const { params, keys, exportTitle, agentBusinessIncome: { dayTableDisplay } } = this.props
        const day = params && params.day ? moment(params.day, "YYYY-MM-DD").format("YYYY年MM月DD日") : ""
        return (
            <div className="filterPageMain">
                <p style={{ paddingBottom: "2em", fontSize: "1.1em" }}>{day}收入数据</p>
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                        onInputChange: (e, that) => {
                            that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) })
                        }
                    }}
                    searchButtons={{
                        searchCallBack: this.props.query
                    }}
                    exportObj={{ columns, exportTitle, dayTableDisplay, ids: keys }}
                    otherParams={{ time: this.props.params.day }}
                />
            </div>
        )
    }
}

Filter.propTypes = {}

export default Filter
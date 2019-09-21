/**
 * Created by C:\Users\admin on 2019/09/21.
 */

import React from 'react'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './monthTable'
import moment from "moment"

@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            queryData: {
                type: 2,
                time: this.props.params.month
            }
        }
    }

    queryChange = queryData => {
        this.setState({ queryData })
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'agentBusinessIncome/set',
            payload: {
                selectedRowKeys
            }
        })
    }

    render() {
        const { queryData } = this.state
        const { agentBusinessIncome, loading, dispatch, params } = this.props
        const { monthSelectedRowKeys } = agentBusinessIncome
        const month = params && params.month ? moment(params.month, "YYYY-MM-DD").format("YYYY年MM月") : ""

        return (
            <div className="content-inner">
                <p style={{paddingBottom: "2em", fontSize: "1.1em"}}>{month}收入数据</p>
                <Table
                    select={this.select}
                    agentBusinessIncome={agentBusinessIncome}
                    selectedRowKeys={monthSelectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'agentBusinessIncomeMonthExport'}
                />
            </div>
        )
    }
}

export default connect(
    ({ agentBusinessIncome, app, loading }) => ({ agentBusinessIncome, productId: app.productId, loading })
)(Index)

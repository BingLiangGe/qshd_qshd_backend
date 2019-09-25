/**
 * Created by C:\Users\admin on 2019/09/21.
 */

import React from 'react'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './dayTable'
import Filter from './dayFilter'

@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            queryData: {
                time: this.props.params.day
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
        const { daySelectedRowKeys } = agentBusinessIncome

        return (
            <div className="content-inner">
                <Filter
                    keys={daySelectedRowKeys}
                    agentBusinessIncome={agentBusinessIncome}
                    query={this.queryChange}
                    dispatch={dispatch}
                    params={params}
                    exportTitle={'agentBusinessIncomeDayExport'}
                />
                <Table
                    select={this.select}
                    agentBusinessIncome={agentBusinessIncome}
                    selectedRowKeys={daySelectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'agentBusinessIncomeDayExport'}
                />
            </div>
        )
    }
}

export default connect(
    ({ agentBusinessIncome, app, loading }) => ({ agentBusinessIncome, productId: app.productId, loading })
)(Index)

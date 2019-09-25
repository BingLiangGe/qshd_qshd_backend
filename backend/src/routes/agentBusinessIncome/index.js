/**
 * Created by C:\Users\admin on 2019/09/21.
 */

import React from 'react'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './table'
import Filter from './filter'

@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            queryData: {
                type: 1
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
        const { agentBusinessIncome, loading, dispatch } = this.props
        const { selectedRowKeys } = agentBusinessIncome

        return (
            <div className="content-inner">
                <Filter
                    keys={selectedRowKeys}
                    agentBusinessIncome={agentBusinessIncome}
                    query={this.queryChange}
                    dispatch={dispatch}
                    queryParams={queryData}
                    exportTitle={'agentBusinessIncomeExport'}
                />
                <Table
                    select={this.select}
                    agentBusinessIncome={agentBusinessIncome}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'agentBusinessIncomeExport'}
                />
            </div>
        )
    }
}

export default connect(
    ({ agentBusinessIncome, app, loading }) => ({ agentBusinessIncome, productId: app.productId, loading })
)(Index)

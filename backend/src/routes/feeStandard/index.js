/**
 * Created by lcchen on 2018/07/10.
 */

import React from 'react'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './table'
import Filter from './filter'
import Detail from './detail'

@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            queryData: {}
        }
    }

    queryChange = queryData => {
        this.setState({ queryData })
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'feeStandard/set',
            payload: {
                selectedRowKeys
            }
        })
    }

    onOk = d => {
        this.props.dispatch({
            type: `feeStandard/${d.id ? 'edit' : 'add'}`,
            payload: d
        })
    }

    render() {
        const { queryData } = this.state
        const { feeStandard, loading, dispatch } = this.props
        const { selectedRowKeys } = feeStandard
        const confirmLoading = loading.effects[feeStandard.detail && feeStandard.detail.id ? "feeStandard/edit" : "feeStandard/add"]

        return (
            <div className="content-inner">
                <Filter
                    loading={loading}
                    keys={selectedRowKeys}
                    feeStandard={feeStandard}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'feeStandardExport'}
                />
                <Table
                    select={this.select}
                    feeStandard={feeStandard}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'feeStandardExport'}
                />
                <Detail
                    dispatch={dispatch}
                    confirmLoading={confirmLoading}
                    detail={feeStandard.detail}
                    onOk={this.onOk}
                    loading={loading}
                />
            </div>
        )
    }
}

export default connect(
    ({ feeStandard, app, loading }) => ({ feeStandard, productId: app.productId, loading })
)(Index)

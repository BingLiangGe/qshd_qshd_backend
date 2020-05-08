/**
 * Created by C:\Users\admin on 2020/05/08.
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
            queryData: {}
        }
    }

    queryChange = queryData => {
        this.setState({ queryData })
    }

    reloadList = () => {
        const { queryData } = this.state
        this.queryChange({ ...queryData, random: Math.random() })
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'FAQList/set',
            payload: {
                selectedRowKeys
            }
        })
    }

    render() {
        const { queryData } = this.state
        const { FAQList, loading, dispatch } = this.props
        const { selectedRowKeys } = FAQList

        return (
            <div className="content-inner">
                <Filter
                    reloadList={this.reloadList}
                    keys={selectedRowKeys}
                    FAQList={FAQList}
                    queryData={queryData}
                    query={this.queryChange}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'FAQListExport'}
                />
                <Table
                    reloadList={this.reloadList}
                    select={this.select}
                    FAQList={FAQList}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'FAQListExport'}
                />
            </div>
        )
    }
}

export default connect(
    ({ FAQList, app, loading }) => ({ FAQList, productId: app.productId, loading })
)(Index)

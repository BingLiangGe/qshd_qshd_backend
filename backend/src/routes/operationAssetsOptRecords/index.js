/**
 * Created by C:\Users\CH_Wang on 2018/11/19.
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

    componentWillMount() {
        const { queryData } = this.state
        const query = this.props.location.query
        const dmsUserName = query.userName ? decodeURIComponent(query.userName) : null
        if (dmsUserName) {
            this.setState({
                queryData: { ...queryData, dmsUserName }
            })
        }
    }

    queryChange = queryData => {
        this.setState({ queryData })
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'faultRecord/set',
            payload: {
                selectedRowKeys
            }
        })
    }

    render() {
        const { queryData } = this.state
        const { faultRecord, loading, dispatch } = this.props
        const { selectedRowKeys } = faultRecord
        const query = this.props.location.query
        const dmsUserName = query.userName ? { dmsUserName: decodeURIComponent(query.userName) } : null
        return (
            <div className="content-inner">
                <Filter
                    keyWord={dmsUserName}
                    keys={selectedRowKeys}
                    faultRecord={faultRecord}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'faultRecordExport'}
                />
                <Table
                    select={this.select}
                    faultRecord={faultRecord}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'faultRecordExport'}
                />
            </div>
        )
    }
}

export default connect(
    ({ faultRecord, app, loading }) => ({ faultRecord, productId: app.productId, loading })
)(Index)

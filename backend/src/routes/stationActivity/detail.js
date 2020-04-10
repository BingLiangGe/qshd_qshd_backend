/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import React from 'react'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import DetailTable from './detailTable'
import DetailFilter from './detailFilter'

@shouldComponentUpdate
class Detail extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            queryData: {
                activityId: null // 活动ID
            }
        }
    }

    componentWillMount() {
        const { params: { id } } = this.props
        const { queryData } = this.state
        this.setState({
            queryData: { ...queryData, activityId: id }
        })
    }

    queryChange = args => {
        const { queryData } = this.state
        this.setState({ queryData: { ...queryData, ...args } })
    }

    select = selectedRowKeysDetail => {
        this.props.dispatch({
            type: 'stationActivity/set',
            payload: {
                selectedRowKeysDetail
            }
        })
    }

    render() {
        const { queryData } = this.state
        const { stationActivity, loading, dispatch } = this.props
        const { selectedRowKeysDetail, detailMsg } = stationActivity

        return (
            <div className="content-inner">
                <DetailFilter
                    keys={selectedRowKeysDetail}
                    stationActivity={stationActivity}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'stationStationActivityExport'}
                />
                <DetailTable
                    select={this.select}
                    stationActivity={stationActivity}
                    selectedRowKeys={selectedRowKeysDetail}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'stationStationActivityExport'}
                />
            </div>
        )
    }
}

export default connect(
    ({ stationActivity, app, loading }) => ({ stationActivity, productId: app.productId, loading })
)(Detail)

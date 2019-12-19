/**
 * Created by C:\Users\admin on 2019/05/25.
 */

import React from 'react'
import { connect } from 'dva'
import { Card, Radio } from 'antd'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import DetailTable from './detailTable'
import DetailFilter from './detailFilter'
import Detailheader from './detailheader'

@shouldComponentUpdate
class Detail extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            queryData: {},
            radioType: 1 // 1 被邀请人 2 缴费人 3 已返利 4 失效人
        }
    }

    componentWillMount() {
        const { dispatch, params: { id } } = this.props
        dispatch({
            type: "stationMasterList/detailMsg",
            payload: id
        })
    }

    queryChange = newQueryData => {
        const { queryData } = this.state
        if (newQueryData.random !== queryData.random) {
            this.setState({ queryData: { ...queryData, ...newQueryData } })
        } else {
            this.setState({ queryData: newQueryData })
        }
    }

    select = selectedRowKeysDetail => {
        this.props.dispatch({
            type: 'stationMasterList/set',
            payload: {
                selectedRowKeysDetail
            }
        })
    }

    render() {
        const { queryData, radioType } = this.state
        const { stationMasterList, loading, dispatch, params: { id } } = this.props
        const { selectedRowKeysDetail, detailMsg } = stationMasterList

        return (
            <div className="content-inner">
                <Card title="用户详情" bordered={false} style={{ marginBottom: "30px" }}>
                    <Detailheader detailMsg={detailMsg}/>
                </Card>
                <Card title={
                    <Radio.Group
                        value={radioType}
                        buttonStyle="outline" onChange={
                        (e) => this.setState({
                            radioType: e.target.value
                        })
                    }
                    >
                        <Radio.Button value={1}>被邀请人</Radio.Button>
                        <Radio.Button value={2}>缴费人</Radio.Button>
                        <Radio.Button value={4}>失效人</Radio.Button>
                        <Radio.Button value={3}>已返利</Radio.Button>
                    </Radio.Group>
                } bordered={false}>
                    <DetailFilter
                        radioType={radioType}
                        keys={selectedRowKeysDetail}
                        stationMasterList={stationMasterList}
                        query={this.queryChange}
                        dispatch={dispatch}
                        paramsId={id}
                        exportTitle={'stationMasterDetailExport'}
                    />
                    <DetailTable
                        select={this.select}
                        stationMasterList={stationMasterList}
                        selectedRowKeys={selectedRowKeysDetail}
                        queryData={{ ...queryData, type: radioType, inviterId: id }}
                        loading={loading}
                        dispatch={dispatch}
                        exportTitle={'stationMasterDetailExport'}
                    />
                </Card>

            </div>
        )
    }
}

export default connect(
    ({ stationMasterList, app, loading }) => ({ stationMasterList, productId: app.productId, loading })
)(Detail)

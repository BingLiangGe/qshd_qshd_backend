/**
 * 消息列表
 */
import React from 'react'
import { message, Row, Col } from 'antd'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './table'
import Filter from './filter'
import { defaultData } from '../../services/enterpriseOperationRecord'
import axios from 'axios'
import { config } from '../../configs'

const { appKey } = config
import { getVersion } from '../../utils/request'

let APIV1 = ''
if (process.env.NODE_ENV !== 'production') {
    APIV1 = '/api/v1'
}


@shouldComponentUpdate
class EnterpriseOperationRecord extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            queryData: { status: 1 },
            delayPeopleNum: 0,
            moneytotal: 0,
            balance: 0,
            irreversibleBalance: 0,
            moneyfrozen: 0
        }
    }

    componentDidMount() {
        const { route: { path } } = this.props
        if (path !== "enterpriseOperationRecordFinance") {
            this.getDatass()
        }
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevState.queryData !== this.state.queryData) {
            this.query()
        }
    }

    getDatass() {
        axios.post(APIV1 + '/company/company/detail', {
            appKey,
            data: {},
            version: getVersion(APIV1 + '/device/cabinet/agentCabinetList')
        }).then((res) => {
            if (res.data.code == 200) {
                const irreversibleBalanceRes = res.data.data.irreversibleBalance
                this.setState({
                    delayPeopleNum: res.data.data.usedDelayPeopleNum + '/' + res.data.data.delayPeopleNum,
                    moneytotal: res.data.data.userDepositcount + "/" + res.data.data.depositUserNum,
                    balance: res.data.data.balance,
                    irreversibleBalance: irreversibleBalanceRes !== null ? irreversibleBalanceRes : 0,
                    moneyfrozen: res.data.data.moneyfrozen
                })
            } else {
                message.error(res.data.message)
            }
        })
    }


    query() {
        // 请求数据
        const { dispatch } = this.props
        const { queryData } = this.state
        let data = {}
        data = { ...defaultData.query }
        data.query = queryData
        dispatch({
            type: 'enterpriseOperationRecord/query',
            payload: data
        })
    }

    queryChange = queryData => {
        this.setState({
            queryData
        })
    }
    select = keys => {
        this.setState({
            keys
        })
    }
    delete = keys => {
        const { dispatch } = this.props
        dispatch({
            type: 'enterpriseOperationRecord/moveIn',
            payload: {
                userIds: keys
            }
        })
    }

    render() {
        const { queryData } = this.state
        const { enterpriseOperationRecord: { tableDisplay, payTypeIds }, loading, dispatch, route: { path } } = this.props
        const isFinance = path === "enterpriseOperationRecordFinance"
        return (
            <div className="content-inner">
                {
                    !isFinance ?
                        <div>
                            <div><h3 style={{
                                fontSize: '14px',
                                paddingLeft: '15px',
                                paddingBottom: '10px',
                                paddingTop: '20px',
                                display: 'inline-block'
                            }}>
                                账号信息</h3>
                                <div style={{ float: 'right', paddingTop: '20px' }}></div>
                            </div>
                            <Row style={{ textAlign: 'center', margin: "30px 0 60px" }}>
                                <Col xs={12} sm={6} md={6} lg={6} style={{ fontSize: '18px', display: 'inline-block' }}><span
                                    style={{ color: "#aaa" }}>余额: </span><span
                                    style={{ fontSize: "28px" }}>{(this.state.balance || 0) + (this.state.irreversibleBalance || 0)}</span></Col>
                                {/*<Col xs={12} sm={8} md={6} lg={6} style={{ fontSize: '18px', display: 'inline-block' }}><span*/}
                                {/*    style={{ color: "#aaa" }}>不可退余额: </span><span*/}
                                {/*    style={{ fontSize: "28px" }}>{this.state.irreversibleBalance}</span></Col>*/}
                                <Col xs={12} sm={6} md={6} lg={6} style={{ fontSize: '18px', display: 'inline-block' }}><span
                                    style={{ color: "#aaa" }}>保证金: </span><span
                                    style={{ fontSize: "28px" }}>{this.state.moneyfrozen}</span></Col>
                                <Col xs={12} sm={6} md={6} lg={6} style={{ fontSize: '18px', display: 'inline-block' }}><span
                                    style={{ color: "#aaa" }}>免押人数: </span><span
                                    style={{ fontSize: "28px" }}>{this.state.moneytotal}</span></Col>
                                <Col xs={12} sm={6} md={6} lg={6} style={{ fontSize: '18px', display: 'inline-block' }}><span
                                    style={{ color: "#aaa" }}>延押人数: </span><span
                                    style={{ fontSize: "28px" }}>{this.state.delayPeopleNum}</span></Col>
                            </Row>
                        </div>
                        : null
                }

                <Filter
                    payTypeIds={payTypeIds}
                    dispatch={dispatch}
                    query={this.queryChange}
                    keys={this.state.keys}
                    delete={this.delete}
                    exportTitle="enterpriseExport"
                    tableDisplay={tableDisplay}
                />
                <Table
                    select={this.select}
                    isFinance={isFinance}
                    query={queryData}
                    loading={loading}
                    exportTitle="enterpriseExport"
                />
            </div>
        )
    }
}

export default connect(
    ({ enterpriseOperationRecord, loading }) => ({ enterpriseOperationRecord, loading })
)(EnterpriseOperationRecord)

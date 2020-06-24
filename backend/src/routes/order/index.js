/**
 * 订单
 */
import React from 'react'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './table'
import Filter from './filter'
import { dayToMoment } from '../../components/dateRange'
import PowerExchangeOpt from "./powerExchangeOpt"
import { message } from "antd"

@shouldComponentUpdate
class Order extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            queryData: {
                beginTime: dayToMoment(1)[0].format('YYYY-MM-DD HH:mm:ss'),
                endTime: dayToMoment(1)[1].format('YYYY-MM-DD HH:mm:ss')
            },
            powerOptVisible: false
        }
    }

    queryChange = queryData => {
        this.setState({ queryData })
    }

    handleOk = (msg) => {
        // 保存更改
        const { dispatch } = this.props
        new Promise((resolve, reject) => {
            dispatch({
                type: 'order/addOrderBase',
                payload: msg,
                resolve
            })
        }).then(res => {
            if (res) {
                message.success("手动换电成功")
                let { queryData } = this.state
                queryData = { ...queryData, random: Math.random() }
                this.queryChange(queryData)
                this.setState({ powerOptVisible: false })
            } else {
                message.error("手动换电失败")
            }
        })
    }

    togglePowerOptVisible = (flag) => {
        this.setState({
            powerOptVisible: flag
        })
    }

    render() {
        // importKeyWord 用于判断是否被引入到其它模块
        const { importKeyWord, user: { permissions }, order, loading, dispatch } = this.props
        const { queryData, powerOptVisible } = this.state
        return (
            <div className={importKeyWord ? '' : 'content-inner'}>
                {/* <Filter
                    togglePowerOptVisible={this.togglePowerOptVisible}
                    order={order}
                    loading={loading}
                    dispatch={dispatch}
                    query={this.queryChange}
                    edit={this.edit}
                    importKeyWord={importKeyWord}
                    exportTitle="orderBaseExport"
                    permissions={permissions}
                /> */}
                <Table
                    queryData={{ ...queryData, ...importKeyWord }}
                    loading={loading}
                    queryChange={this.queryChange}
                    dispatch={dispatch}
                    permissions={permissions}
                    order={order}
                    exportTitle="orderBaseExport"
                />
                {
                    powerOptVisible ?
                        <PowerExchangeOpt
                            order={order}
                            visible={powerOptVisible}
                            loading={loading}
                            dispatch={dispatch}
                            onOk={this.handleOk}
                            handleCancel={() => this.setState({ powerOptVisible: false })}
                        />
                        : null
                }
            </div>
        )
    }
}

export default connect(
    ({ order, loading, app }) => ({ order, loading, user: app.user })
)(Order)

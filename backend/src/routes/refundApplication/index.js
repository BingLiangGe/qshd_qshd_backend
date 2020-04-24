/**
 * Created by C:\Users\admin on 2020/01/13.
 */

import React from 'react'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './table'
import Filter from './filter'
import CustomModal from "./modal"
import DetailModal from "../../components/detailModal"
import moment from "moment"

@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            queryData: {
                applyStatus: this.props.location.query.status
            }
        }
    }

    componentDidUpdate(prevProps, prevState, snapshot) {
        try {
            if (prevProps.location.query.status !== this.props.location.query.status) {
                this.setState({
                    queryData: {
                        applyStatus: this.props.location.query.status
                    }
                })
            }
        } catch (e) {
            console.error(e)
        }
    }

    queryChange = queryData => {
        this.setState({ queryData: { ...queryData, applyStatus: this.props.location.query.status } })
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'refundApplication/set',
            payload: {
                selectedRowKeys
            }
        })
    }

    hideModal = () => {
        const { dispatch, refundApplication: { currentItem }, loading } = this.props
        const loadingFlag = loading.effects[`refundApplication/approval`]
        if (loadingFlag) return
        dispatch({
            type: "refundApplication/edit",
            payload: null
        })
    }

    onOk = (val) => {
        const { dispatch, refundApplication: { currentItem } } = this.props
        new Promise((resolve) => {
            dispatch({
                type: `refundApplication/approval`,
                payload: { ...val, id: currentItem.id },
                resolve
            })
        }).then(res => {
            const { queryData } = this.state
            this.setState({ queryData: { ...queryData, random: Math.random() } })
            this.select([])
        })

    }

    modalToggle = ({ args = {}, pageType }) => {
        const { dispatch } = this.props
        dispatch({
            type: "refundApplication/edit",
            payload: { ...args, pageType }
        })
    }

    renderItem = () => {
        const { refundApplication: { detailItem } } = this.props
        if (detailItem) {
            return {
                "美团付款交易单号": detailItem["tradeNo"],
                "⽀付单号": detailItem["paymentOrderId"],
                "生成的美团退款订单号": detailItem["mtRefundNo"],
                "渠道名称": detailItem["channel"],
                "退款描述": detailItem["isOnlineDesc"],
                "充值单号": detailItem["chargeOrderNo"],
                "系统接口调用生成线下企业付款单号": detailItem["refundChargeOrderNo"],
                "美团用户ID标识": detailItem["mtDriverId"],
                "骑士用户唯一ID标识": detailItem["userId"],
                "查询退款创建时间": detailItem["ctime"] ? moment(detailItem["applyTime"]).format("YYYY-MM-DD HH:mm:ss") : "---",
                "退款更新时间": detailItem["utime"] ? moment(detailItem["applyTime"]).format("YYYY-MM-DD HH:mm:ss") : "---",
                "退款类型": detailItem["refundTypeDesc"],
                "是否可退": detailItem["refundableDesc"],
                "退款金额": detailItem["refundValue"],
                "退款说明": detailItem["refundDesc"],
                "退款状态": detailItem["refundStatusDesc"],
                "省份": detailItem["province"],
                "城市": detailItem["city"],
                "回跳URL": detailItem["callbackUrl"],
                "银行卡户名": detailItem["cardName"],
                "银行卡类别": detailItem["cardBank"],
                "开户行省": detailItem["cardPrivnce"],
                "开户行市": detailItem["cardCity"],
                "开户行名称": detailItem["cardOpenbank"],
                "银行卡卡号": detailItem["cardNum"],
                "银行卡所在开户行编号": detailItem["bankCode"],
                "退款结果": detailItem["reason"],
                "备注": detailItem["remake"],
                "用户昵称": detailItem["userNickname"],
                "用户手机号": detailItem["userMobile"],
                "审批时间": detailItem["applyTime"] ? moment(detailItem["applyTime"]).format("YYYY-MM-DD HH:mm:ss") : "---",
                "审批人ID": detailItem["sysUserId"],
                "审批人账户": detailItem["sysUserName"],
                "审批状态": detailItem["applyStatusDesc"],
                "微信企业付款单号": detailItem["paymentNo"],
                "手续费金额": detailItem["cmmsAmt"],
                "扣除状态": detailItem["deductionStatus"] === 0 ? "未扣除" : detailItem["deductionStatus"] === 1 ? "已扣除" : "---",
                "是否已离职": detailItem["isQuitJob"] === 0 ? "未离职" : detailItem["deductionStatus"] === 1 ? "已离职" : "---"
            }
        } else {
            return false
        }
    }

    toggleDetailModal = record => {
        const { dispatch } = this.props
        dispatch({
            type: "refundApplication/set",
            payload: {
                detailItem: record
            }
        })
    }

    render() {
        const { queryData } = this.state
        const { refundApplication, monthlyFreezing, loading, dispatch, location: { query } } = this.props
        const { selectedRowKeys, currentItem, detailItem } = refundApplication

        return (
            <div className="content-inner">
                <Filter
                    keys={selectedRowKeys}
                    refundApplication={refundApplication}
                    monthlyFreezing={monthlyFreezing}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'refundApplicationExport'}
                />
                <Table
                    toggleDetailModal={this.toggleDetailModal}
                    modalToggle={this.modalToggle}
                    select={this.select}
                    refundApplication={refundApplication}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'refundApplicationExport'}
                />
                {
                    currentItem && (
                        <CustomModal
                            status={query.status}
                            currentItem={currentItem}
                            hideModal={this.hideModal}
                            onOk={this.onOk}
                            loading={loading}
                            dispatch={dispatch}
                            dataObj={refundApplication}
                        />
                    )
                }
                {
                    detailItem && this.renderItem() ?
                        <DetailModal
                            content={detailItem}
                            renderItem={this.renderItem()}
                            onCancelCallBack={() => this.toggleDetailModal(false)}
                        />
                        : null
                }
            </div>
        )
    }
}

export default connect(
    ({ refundApplication, monthlyFreezing, app, loading }) => ({
        refundApplication,
        monthlyFreezing,
        productId: app.productId,
        loading
    })
)(Index)

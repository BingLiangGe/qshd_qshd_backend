/**
 * Created by C:\Users\CH_Wang on 2018/10/29.
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { dayToMoment } from "../../components/dateRange";
import RestoreAccountModal from "./restoreAccountModal"
import DetailModal from '../../components/detailModal'
import moment from "moment"

@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: {

            },
        };
    }

    queryChange = queryData => {
        this.setState({ queryData });
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'batteryLose/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    modalToggle = ({ args = {}, pageType }) => {
        const { dispatch } = this.props
        dispatch({
            type: "batteryLose/edit",
            payload: { ...args, pageType }
        })
    }

    onOk = (val) => {
        const { dispatch, batteryLose: { currentItem } } = this.props
        new Promise((resolve) => {
            dispatch({
                type: `batteryLose/apply`,
                payload: { ...val, id: currentItem.id },
                resolve
            })
        }).then(res => {
            const { queryData } = this.state
            this.setState({ queryData: { ...queryData, random: Math.random() } });
            this.select([])
        })

    }

    hideModal = () => {
        const { dispatch, batteryLose: { currentItem }, loading } = this.props
        const loadingFlag = currentItem ? loading.effects[`batteryLose/${currentItem.id ? "update" : "create"}`] : false
        if (loadingFlag) return
        dispatch({
            type: "batteryLose/edit",
            payload: null
        })
    }

    renderItem = () => {
        const { batteryLose: { detailItem } } = this.props
        if (detailItem) {
            return {
                "订单号": detailItem["orderNo"],
                "设备sno": detailItem["barCode"],
                "电池条码": detailItem["sno"],
                "地区": detailItem["city"],
                "用户昵称": detailItem["userName"],
                "用户ID": detailItem["userId"],
                "用户联系方式": detailItem["userMobile"],
                // "系统用户名称": detailItem["sysUsername"],
                // "系统申请用户ID": detailItem["sysUserId"],
                "创建时间": detailItem["ctime"],
                "扣除个人押金": detailItem["depositOrderNos"] ? detailItem["money"] : "0",
                "扣除个人月租": detailItem["fee"],
                "扣除企业保证金": detailItem["depositComapanyOrderNos"] ? detailItem["money"] : "0",
                "扣除企业月租": detailItem["companyFee"],
                "扣除租金卡号的订单号": detailItem["orderNos"],
                // "找回可补偿剩余天数": detailItem["remainderDay"],
                // "找回可补偿天数明细": detailItem["remainderDayInfo"],
                // "找回可补偿的企业余额": detailItem["remainderCompanyMoney"],
                // "扣除的个人押金订单号": detailItem["depositOrderNos"],
                "扣除的企业押金订单号": detailItem["depositComapanyOrderNos"],
                "丢失原因": detailItem["lossRemake"],
                "是否是企业用户": detailItem["isCompany"] ? "是" : "否",
                "企业ID": detailItem["companyId"],
                "企业名称": detailItem["companyName"],
                "审批退回状态": detailItem["auditStatus"] === 1 ? "待审核" : detailItem["auditStatus"] === 2 ? "审核通过" : detailItem["auditStatus"] === 3 ? "审核不通过" : detailItem["auditStatus"] === 4 ? "已退款" : "---",
                "审批时间": detailItem["auditTime"] ? moment(detailItem["auditTime"]).format('YYYY-MM-DD HH:mm:ss') : "---",
                "审批单号": detailItem["auditRefundNo"],
            }
        } else {
            return false;
        }
    }

    toggleDetailModal = record => {
        const { dispatch } = this.props
        dispatch({
            type: "batteryLose/set",
            payload: {
                detailItem: record
            }
        })
    }

    render() {
        const { queryData } = this.state;
        const { batteryLose, loading, dispatch } = this.props;
        const { selectedRowKeys, currentItem, detailItem } = batteryLose;
        return (
            <div className="content-inner">
                <Filter
                    modalToggle={this.modalToggle}
                    keys={selectedRowKeys}
                    batteryLose={batteryLose}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'batteryLoseExport'}
                />
                <Table
                    toggleDetailModal={this.toggleDetailModal}
                    select={this.select}
                    batteryLose={batteryLose}
                    selectedRowKeys={selectedRowKeys}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'batteryLoseExport'}
                />
                {
                    currentItem && (
                        <RestoreAccountModal
                            currentItem={currentItem}
                            hideModal={this.hideModal}
                            onOk={this.onOk}
                            loading={loading}
                            dispatch={dispatch}
                            dataObj={batteryLose}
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
        );
    }
}

export default connect(
    ({ batteryLose, app, loading }) => ({ batteryLose, productId: app.productId, loading })
)(Index);

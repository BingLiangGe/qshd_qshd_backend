/**
 * 优惠券详情页
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { Tabs } from 'antd';
import Pc, { isReleaseVersion } from '../../components/permissionControl';
import { api, defaultData } from '../../services/batteryLose';
import ApplyTable from './applyTable';
import ApplyFilter from './applyFilter';
import RestoreAccountModal from "./restoreAccountModal"

const TabPane = Tabs.TabPane;


class Apply extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            queryData: {},
        }
    }

    queryChange = queryData => {
        this.setState({ queryData });
    }

    modalToggle = ({ args = {}, pageType, readonly }) => {
        const { dispatch } = this.props
        dispatch({
            type: "set",
            payload: {
                applyImgs: []
            }
        })
        dispatch({
            type: "batteryLose/edit",
            payload: { ...args, pageType, readonly }
        })
        dispatch({
            type: "batteryLose/getApplyImgs",
            payload: { lossRecordId: args.lossRecordId }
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

    onOk = (val) => {
        const { dispatch, batteryLose: { currentItem } } = this.props
        new Promise((resolve) => {
            dispatch({
                type: `batteryLose/audit`,
                payload: { ...val, id: currentItem.id },
                resolve
            })
        }).then(res => {
            const { queryData } = this.state
            this.setState({ queryData: { ...queryData, random: Math.random() } });
        })

    }

    render() {
        const { queryData } = this.state;
        const { batteryLose, loading, dispatch, params: { id } } = this.props
        const { currentItem } = batteryLose
        return (
            <div className="content-inner">
                <div>
                    <ApplyFilter
                        batteryLose={batteryLose}
                        query={this.queryChange}
                        dispatch={dispatch}
                    />
                    <ApplyTable
                        batteryLose={batteryLose}
                        queryData={queryData}
                        loading={loading}
                        dispatch={dispatch}
                        modalToggle={this.modalToggle}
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
                </div>
            </div>
        );
    }
}

Apply.propTypes = {

};

export default connect(
    ({ batteryLose, loading }) => ({ batteryLose, loading })
)(Apply);

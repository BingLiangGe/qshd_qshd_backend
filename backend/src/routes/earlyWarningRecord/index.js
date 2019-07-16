/**
 * Created by C:\Users\admin on 2019/05/31.
 */

import React from 'react';
import { connect } from 'dva';
import { message } from 'antd';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import Detail from './detail';
import { dayToMoment } from "../../components/dateRange";


const styles = {
    warnTitle: {
        fontSize: "1.2em",
        fontWeight: "bold",
    },
    warnContent: {
        marginLeft: "20px",
    },
}
@shouldComponentUpdate
class Index extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: {
                begin: dayToMoment(30)[0] ? dayToMoment(30)[0].format('YYYY-MM-DD HH:mm:ss') : '',
                end: dayToMoment(30)[1] ? dayToMoment(30)[1].format('YYYY-MM-DD HH:mm:ss') : '',
            },
            finishWarnVisible: false,
        };
    }

    queryChange = newQueryData => {
        const { queryData } = this.state
        if (newQueryData.random !== queryData.random) {
            this.setState({ queryData: { ...queryData, ...newQueryData } });
        } else {
            this.setState({ queryData: newQueryData });
        }
    }

    select = selectedRowKeys => {
        this.props.dispatch({
            type: 'earlyWarningRecord/set',
            payload: {
                selectedRowKeys
            }
        });
    }

    toggleModal = (arg) => {
        const { dispatch } = this.props;
        dispatch({
            type: "earlyWarningRecord/set",
            payload: {
                detail: arg
            }
        })
        if (JSON.stringify(arg) === "{}") {
            let { queryData } = this.state
            queryData = { ...queryData, random: Math.random() }
            this.queryChange(queryData)
        }
    }

    toggleFinish = (arg) => {
        this.setState({
            finishWarnVisible: arg
        })
    }

    submitWarning = (msg, type) => {
        const { dispatch } = this.props;
        const messageText = type === 1 ? "接受" : "处理"
        new Promise((resolve, reject) => {
            dispatch({
                type: `earlyWarningRecord/${type === 1 ? "acceptWarninghandle" : "completeWarninghandle"}`,
                payload: msg,
                resolve
            });
        }).then(res => {
            const { dispatch } = this.props
            if (res) {
                dispatch({
                    type: "earlyWarningRecord/set",
                    payload: {
                        detail: res
                    }
                })
                message.success(`${messageText}预警成功`)
                if (type === 2) {
                    this.toggleFinish(false)
                }
            } else {
                message.error(`${messageText}预警失败`)
            }
        })
    }

    render() {
        const { queryData, finishWarnVisible } = this.state;
        const { earlyWarningRecord, loading, dispatch } = this.props;
        const { selectedRowKeys, detail, warningLevelData } = earlyWarningRecord;
        return (
            <div className="content-inner">
                <div>
                    <span style={styles.warnTitle}>预警级别数量 </span>
                    <span>( </span>
                    <span>低风险: {warningLevelData.two || 0}</span>
                    <span style={styles.warnContent}>常规: {warningLevelData.one || 0}</span>
                    <span style={styles.warnContent}>高风险: {warningLevelData.three || 0}</span>
                    <span style={styles.warnContent}>事故: {warningLevelData.four || 0}</span>
                    <span> )</span>
                </div>
                <Filter
                    keys={selectedRowKeys}
                    earlyWarningRecord={earlyWarningRecord}
                    query={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'earlyWarningRecordExport'}
                />
                <Table
                    toggleModal={this.toggleModal}
                    select={this.select}
                    earlyWarningRecord={earlyWarningRecord}
                    selectedRowKeys={selectedRowKeys}
                    queryChange={this.queryChange}
                    queryData={queryData}
                    loading={loading}
                    dispatch={dispatch}
                    exportTitle={'earlyWarningRecordExport'}
                />
                {
                    JSON.stringify(detail) !== "{}" &&
                    <Detail
                        detailMsg={detail}
                        toggleModal={this.toggleModal}
                        finishWarnVisible={finishWarnVisible}
                        toggleFinish={this.toggleFinish}
                        loading={loading}
                        submitWarning={this.submitWarning}
                    />
                }
            </div>
        );
    }
}

export default connect(
    ({ earlyWarningRecord, app, loading }) => ({ earlyWarningRecord, productId: app.productId, loading })
)(Index);

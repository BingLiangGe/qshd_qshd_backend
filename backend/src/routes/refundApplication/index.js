/**
 * Created by C:\Users\admin on 2020/01/13.
 */

import React from 'react'
import { connect } from 'dva'
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate'
import Table from './table'
import Filter from './filter'
import CustomModal from "./modal"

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

    render() {
        const { queryData } = this.state
        const { refundApplication, monthlyFreezing, loading, dispatch, location: { query } } = this.props
        const { selectedRowKeys, currentItem } = refundApplication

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

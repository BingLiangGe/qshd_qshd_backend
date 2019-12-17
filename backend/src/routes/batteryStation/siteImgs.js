import React, { Component } from 'react'
import { Button, Card, message } from "antd"
import PropTypes from 'prop-types'
import SiteImgsTable from "./siteImgsTable"
import { api } from "../../services/batteryStation"
import Pc from "../../components/permissionControl"
import SiteImgsModal from "./siteImgsModal"


const styles = {
    tabs: {
        padding: '0 17px',
        marginTop: '20px'
    }
}

class SiteImgs extends Component {
    constructor(props) {
        super(props)
        this.state = {
            detailData: {},
            queryData: {}
        }
    }

    queryChange = newQueryData => {
        const { queryData } = this.state
        if (newQueryData.random !== queryData.random) {
            this.setState({ queryData: { ...queryData, ...newQueryData } })
        } else {
            this.setState({ queryData: newQueryData })
        }
    }

    showAddEditModal = (args = {}) => {
        const { dispatch } = this.props
        dispatch({
            type: "batteryStation/edit",
            payload: args
        })

    }

    hideModal = () => {
        const { dispatch, batteryStation: { siteImgsCurrentItem }, loading } = this.props
        const loadingFlag = siteImgsCurrentItem ? loading.effects[`batteryStation/addAndEditSiteImgs`] : false
        if (loadingFlag) return
        dispatch({
            type: "batteryStation/edit",
            payload: null
        })
    }

    onOk = (val) => {
        const { dispatch, batteryStation: { siteImgsCurrentItem } } = this.props
        new Promise((resolve) => {
            dispatch({
                type: `batteryStation/addAndEditSiteImgs`,
                payload: val,
                resolve
            })
        }).then(res => {
            const { queryData } = this.state
            this.setState({ queryData: { ...queryData, random: Math.random() } })
        })

    }

    render() {
        const { dispatch, loading, batteryStation } = this.props
        const { siteImgsCurrentItem } = batteryStation
        const { queryData } = this.state
        const addAndEditLoading = loading.effects[`batteryStation/addAndEditSiteImgs`]
        const siteImgsTitle = siteImgsCurrentItem && siteImgsCurrentItem.id ? "编辑站点图片" : "添加站点图片"

        return (
            <div style={styles.tabs}>
                <div style={{ textAlign: "right", marginBottom: "2em" }}>
                    <Pc url={api.addAndEditSiteImgs}>
                        <Button onClick={() => this.showAddEditModal()}>添加站点图片</Button>
                    </Pc>
                </div>
                <SiteImgsTable
                    showModal={this.showAddEditModal}
                    batteryStation={batteryStation}
                    queryData={queryData}
                    loading={loading}
                    queryChange={this.queryChange}
                    dispatch={dispatch}
                    exportTitle={'siteImgsExport'}
                />
                {
                    siteImgsCurrentItem && (
                        <SiteImgsModal
                            currentItem={siteImgsCurrentItem}
                            hideModal={this.hideModal}
                            onOk={this.onOk}
                            loadingFlag={addAndEditLoading}
                            title={siteImgsTitle}
                            dispatch={dispatch}
                            dataObj={batteryStation}
                        />
                    )
                }
            </div>
        )
    }
}

SiteImgs.propTypes = {}

export default SiteImgs
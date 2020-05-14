/**
 * 设备详情
 */
import React, { Component } from 'react'
import { connect } from 'dva'
import { Button, Card, Spin, Tabs } from 'antd'
import DetailInfo from './detailInfo'
import StationTable from './stationTable'
import RecordTable from './recordTable'
import DevicePasswordRecording from './devicePasswordRecording'
import CabinetRebootList from './cabinetRebootList'
import WaitTimeList from './waitTimeList'
import HistoryUpgradeLogs from './historyUpgradeLogs'
import SiteImgs from './siteImgs'
import DeviceTable from "../device/table"
import Pc, { checkPermissions } from '../../components/permissionControl';
import { api } from '@/services/batteryStation'


require('./detailGrid.less')
const TabPane = Tabs.TabPane

const styles = {
    back: {
        marginLeft: '1em'
    },
    bv: {
        textAlign: 'right',
        float: 'right'
    },
    container: {
        width: '100%',
        minHeight: '380px',
        padding: '1px',
        overflow: 'hidden'
    },
    tabs: {
        padding: '0 17px',
        marginTop: '20px'
    },
    tabsPanel: {
        width: '100%',
        minHeight: '200px'
    }
}

class Detail extends Component {
    state = { k: '1' }

    componentWillMount() {
        this.props.dispatch({
            type: 'batteryStation/detail',
            payload: this.props.params.id
        })
    }

    save = (status) => {
        const [detailData, lal, ssq, exclusiveChecked, exclusiveValue] = this.detail.getValue()
        const [longitude, latitude] = lal
        const [province, city, area, street] = ssq
        const exclusive = exclusiveChecked && exclusiveValue instanceof Array ? exclusiveValue.toString() : null
        new Promise((resolve, reject) => {
            this.props.dispatch({
                type: 'batteryStation/update',
                payload: {
                    sno: detailData.sno,
                    showInClient: detailData.showInClient,
                    name: detailData.name,
                    remarks: detailData.remarks,
                    address: detailData.address,
                    province, city, area, street,
                    longitude, latitude,
                    settlementDay: detailData.settlementDay,
                    activationSave: status,
                    exclusive
                },
                resolve
            })
        }).then(err => {
            this.detail.changeDetailData()
        })
    }


    render() {
        const { loading, batteryStation, dispatch, permissionsMap } = this.props
        console.log(permissionsMap, permissionsMap.get(api.doorList))
        const { TabsKey } = batteryStation
        const rightButton = (
            <div style={styles.bv}>
                {TabsKey === '1' ? <Button type="primary" onClick={() => this.save(true)}>激活保存</Button> : null}
                {TabsKey === '1' ?
                    <Button type="primary" style={styles.back} onClick={() => this.save(false)}>保存</Button> : null}
                <Button style={styles.back} onClick={() => window.history.back()}>返回列表</Button>
            </div>
        )
        return (
            <Spin spinning={loading.effects['batteryStation/detail']}>
                <div className="content-inner">
                    <Card title={'充电站详情'} noHovering={false} bodyStyle={styles.container} extra={rightButton}>
                        <Tabs defaultActiveKey={TabsKey} type="line" style={styles.tabs}
                            onChange={k => dispatch({ type: "batteryStation/set", payload: { TabsKey: k } })}>
                            <TabPane tab="基本信息" key="1" style={styles.tabsPanel}>
                                <DetailInfo batteryStation={batteryStation} ref={d => this.detail = d} loading={loading}
                                    dispatch={dispatch} />
                            </TabPane>
                            {checkPermissions(permissionsMap, api.doorList) && <TabPane tab="柜门管理" key="2" style={styles.tabsPanel}>
                                <StationTable batteryStation={batteryStation} queryData={{ sno: this.props.params.id }}
                                    dispatch={dispatch} loading={loading} />
                            </TabPane>}
                            <TabPane tab="用电记录" key="3" style={styles.tabsPanel}>
                                <RecordTable batteryStation={batteryStation} queryData={{ sno: this.props.params.id }}
                                    dispatch={dispatch} loading={loading} />
                            </TabPane>
                            <TabPane tab="设备下发设置密码记录" key="4" style={styles.tabsPanel}>
                                <DevicePasswordRecording batteryStation={batteryStation}
                                    queryData={{ cabinetSno: this.props.params.id }}
                                    dispatch={dispatch} loading={loading} />
                            </TabPane>
                            <TabPane tab="下发重启设备记录" key="5" style={styles.tabsPanel}>
                                <CabinetRebootList batteryStation={batteryStation}
                                    queryData={{ cabinetSno: this.props.params.id }} dispatch={dispatch}
                                    loading={loading} />
                            </TabPane>
                            <TabPane tab="用户等待时长统计列表" key="6" style={styles.tabsPanel}>
                                <WaitTimeList batteryStation={batteryStation}
                                    queryData={{ cabinetSno: this.props.params.id }} dispatch={dispatch}
                                    loading={loading} />
                            </TabPane>
                            <TabPane tab="历史升级记录" key="7" style={styles.tabsPanel}>
                                <HistoryUpgradeLogs batteryStation={batteryStation}
                                    queryData={{ cabinetSno: this.props.params.id }} dispatch={dispatch}
                                    loading={loading} />
                            </TabPane>
                            <TabPane tab="站点图片" key="8" style={styles.tabsPanel}>
                                <SiteImgs batteryStation={batteryStation}
                                    queryData={{ cabinetSno: this.props.params.id }} dispatch={dispatch}
                                    loading={loading} />
                            </TabPane>


                        </Tabs>
                    </Card>
                </div>
            </Spin>
        )
    }
}

Detail.propTypes = {}

export default connect(({ batteryStation, loading, app: { user: { permissionsMap } } }) => ({ batteryStation, loading, permissionsMap }))(Detail)

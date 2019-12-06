/**
 * 设备筛选
 */
import React from 'react'
import { Button, Input, Select, Modal, message } from 'antd'
import { connect } from 'dva'
import Filter, { styles } from '../../../components/filter'
import { options, options1, workStatusLease, workStatusGdms, onlineStatus } from '../../device/filter'
import { api as apiPaths } from '../../../services/device'
import { isReleaseVersion } from '../../../components/permissionControl'
import axios from 'axios'
import { config } from '../../../configs'

const { appKey } = config
import { getVersion } from '../../../utils/request'
import { query, defaultData } from '../../../services/device'
import FilterBottons from "@/components/FilterBottons"

let APIV1 = ''
if (process.env.NODE_ENV !== 'production') {
    APIV1 = '/api/v1'
}

@connect(({ app }) => ({ user: app.user }))
class DeviceFilter extends Filter {
    state = {
        key: 'mac',
        keyWord: '',
        workStatusKey: '',
        onlineStatusKey: '',
        mac: '',
        modalVisible: false,
        modal2Visible: false
    }
    defaultState = { ...this.state }

    pretreatment(data) {
        const { workStatusKey, onlineStatusKey, ...d } = data
        if (d.keyWord) {
            d[data.key] = d.keyWord
            delete d.key
            delete d.keyWord
        }
        return {
            ...d,
            workStatus: workStatusKey,
            onlineStatus: onlineStatusKey
        }
    }

    // queryData(data) {
    //   // 调用请求
    //   console.dir(data)
    //   let queryDatas = {
    //     appKey:data.appKey,
    //     version: data.version,
    //     agent_id:this.getQueryString(),
    //     currentPage:data.current,
    //     pageSize:data.size,
    //   }
    //   return query(queryDatas);
    // }

    getQueryString() {
        let regUrl = location.href.substr(location.href.indexOf('/agentList/') + 11)
        return regUrl || 0
    }

    deleteDevice = () => {
        axios.post(APIV1 + '/agent/detail/unbindCabinetToAgent', {
            appKey,
            data: {
                agent_id: this.getQueryString(),
                mac: this.state.mac
            },
            version: getVersion(APIV1 + '/agent/detail/unbindCabinetToAgent')
        }).then((res) => {
            console.dir(res)
            if (res.data.code == 200) {
                message.success("解除绑定成功成功")
                this.setState({ modal2Visible: false })
                this.props.onChange({
                    appKey,
                    version: getVersion(APIV1 + '/agent/detail/bindCabinetToAgent'),
                    agent_id: this.getQueryString(),
                    currentPage: 1,
                    pageSize: 10
                })
                this.search()
            } else {
                message.error(res.data.message)
            }
        })
    }

    addDevice = () => {
        axios.post(APIV1 + '/agent/detail/bindCabinetToAgent', {
            appKey,
            data: {
                agent_id: this.getQueryString(),
                mac: this.state.mac
            },
            version: getVersion(APIV1 + '/agent/detail/bindCabinetToAgent')
        }).then((res) => {
            console.dir(res)
            if (res.data.code == 200) {
                message.success("绑定成功")
                this.setState({ modalVisible: false })
                this.props.onChange({
                    appKey,
                    version: getVersion(APIV1 + '/agent/detail/bindCabinetToAgent'),
                    agent_id: this.getQueryString(),
                    currentPage: 1,
                    pageSize: 10
                })
                this.search()
            } else {
                message.error(res.data.message)
            }
        })
    }

    showAddDevice = () => {
        this.setState({
            modalVisible: true
        })
    }
    showDeleteDevice = () => {
        this.setState({
            modal2Visible: true
        })
    }

    render() {
        const { user } = this.props
        const { key, workStatusKey, onlineStatusKey, keyWord, modalVisible, modal2Visible, mac } = this.state
        const isRelease = isReleaseVersion(user.permissions, apiPaths.query)
        return (
            <div style={{ ...styles.searchBox, height: "8em" }}>
                <Select style={styles.select} value={key} onChange={key => this.setState({ key })}>
                    {(isRelease ? options : options1).map(o => <Option value={o.value}>{o.name}</Option>)}
                </Select>
                <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord}
                       onChange={e => this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })}/>

                <div style={styles.dr}>
                    <Select style={styles.select} value={workStatusKey}
                            onChange={workStatusKey => this.setState({ workStatusKey })}>
                        {(isRelease ? workStatusLease : workStatusGdms).map(o => <Option
                            value={o.value}>{o.name}</Option>)}
                    </Select>
                </div>

                <div style={styles.dr}>
                    <Select style={styles.select} value={onlineStatusKey}
                            onChange={onlineStatusKey => this.setState({ onlineStatusKey })}>
                        {onlineStatus.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                </div>

                <div style={styles.s}>
                    <div style={{ marginBottom: "10px" }}>
                        <FilterBottons search={this.search} reset={this.reset}/>
                    </div>
                    <div style={{ textAlign: "right" }}>
                        <Button onClick={this.showDeleteDevice} style={styles.but} icon="sync">解除绑定</Button>
                        <Button onClick={this.showAddDevice} icon="sync">绑定柜子</Button>
                    </div>
                </div>
                <Modal
                    title="绑定设备"
                    visible={modalVisible}
                    onOk={this.addDevice}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    <Input placeholder="请填写Mac地址" style={styles.input}
                           value={mac}
                           onChange={e => this.setState({ mac: e.target.value })}/>
                </Modal>
                <Modal
                    title="解除设备绑定"
                    visible={modal2Visible}
                    onOk={this.deleteDevice}
                    onCancel={() => this.setState({ modal2Visible: false })}
                >
                    <Input placeholder="请填写Mac地址" style={styles.input}
                           value={mac}
                           onChange={e => this.setState({ mac: e.target.value })}/>
                </Modal>
            </div>
        )
    }
}

export default DeviceFilter

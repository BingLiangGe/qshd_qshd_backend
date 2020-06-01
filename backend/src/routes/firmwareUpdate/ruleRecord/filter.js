/**
 * Created by C:\Users\admin on 2019/03/22.
 */

import React, { Component } from 'react'
import { Button, Modal, message, Radio, Row, Col } from 'antd'
import PermissionControl from '../../../components/permissionControl'
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"

const RadioGroup = Radio.Group
const RadioButton = Radio.Button

const styles = {
    but: {
        marginRight: '1em'
    },
    s: {
        float: 'right'
    },
    rd: {
        float: 'right',
        paddingTop: '10px',
        paddingRight: '1em'
    }
}

export const options = [
    { name: '站点名', value: 'cabinetName' },
    { name: '柜子mac', value: 'cabinetMac' }
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'cabinetName',
            workStatusKey: ''
        }
    }

    openModal = () => {
        const { keys } = this.props
        if (keys && keys.length) {
            this.setState({ modalVisible: true })
        } else {
            message.warn('请选择要删除的选项')
        }
    }

    delete = () => {
        const { keys, dispatch } = this.props
        dispatch({
            type: "firmwareUpdate/remove",
            payload: keys,
            callback: () => {
                this.props.select([])
                this.setState({ modalVisible: false })
            }
        })
    }

    render() {
        const { key, workStatusKey, modalVisible } = this.state
        const { keys, exportTitle, firmwareUpdate: { tableDisplay }, loading } = this.props
        return (
            <div className="filterPageMain">
                <FillterComponent
                    ref={ref => this.fillterComponentRef = ref}
                    searchInput={{
                        options,
                        key,
                        onInputChange: (e, that) => {
                            that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "id" }) })
                        }
                    }}
                    searchDateRange={{}}
                    searchButtons={{
                        searchCallBack: this.props.query
                    }}
                    // otherParams={{ type: workStatusKey }}
                />
            </div>
        )
    }
}

export default IndexFilter

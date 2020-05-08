/**
 * Created by C:\Users\admin on 2020/05/08.
 */

import React, { Component } from 'react'
import { Button, Modal, message, Row, Col } from 'antd'
import Pc from "../../components/permissionControl"
import Export from '../../components/export'
import { columns, typeList } from './table'
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"
import { api } from "../../services/FAQList"
import AddModal from "./addModal"

export const styles = {
    topBtn: {
        textAlign: "right"
    }
}

export const options = [
    { name: '标题', value: 'title' }
]

export const isTopStatus = [
    { name: '是否置顶', value: '' },
    { name: '置顶', value: 1 },
    { name: '未置顶', value: 0 }
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: 'title'
        }
    }

    getQueryData(reload) {
        const { key, keyWord, workStatusKey } = this.state
        return {
            [key]: keyWord,
            status: workStatusKey,
            random: reload === 1 ? Math.random() : undefined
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
        const { keys } = this.props
        // this.setState({ modalVisible: false });
        // this.props.delete(keys);
    }

    search = (reload, params) => {
        // 重新获取数据
        this.fillterComponentRef && this.fillterComponentRef.search(reload, params)
    }

    render() {
        const { key, workStatusKey, modalVisible } = this.state
        const { keys, exportTitle, FAQList: { tableDisplay }, dispatch, loading, reloadList } = this.props
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                        placeholder: "请输入信息",
                        onSelectChange: (e, that) => {
                        },
                        onInputChange: (e, that) => {
                            that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) })
                        }
                    }}
                    searchButtons={{
                        searchCallBack: this.props.query
                    }}
                    workStatusList={[
                        {
                            key: "type",
                            options: typeList,
                            initKey: ""
                        },
                        {
                            key: "isTop",
                            options: isTopStatus,
                            initKey: ""
                        }
                    ]}
                />
                <div style={styles.topBtn}>
                    <Pc url={api.updateFAQ}>
                        <AddModal dispatch={dispatch} ctrlType={1} loading={loading} reloadList={reloadList}/>
                    </Pc>
                </div>
            </div>
        )
    }
}

export default IndexFilter

/**
 * Created by lcchen on 2018/07/10.
 */

import React, { Component } from 'react'
import { Button, Input, Select, Modal, message, Row, Col } from 'antd'
import Export from '../../components/export'
import { columns } from './table'
import FilterBottons from "@/components/FilterBottons"

const styles = {
    marginBottom1em: {
        marginBottom: "1em"
    },
    input: {
        marginRight: "1em"
    },
    select: {
        width: '10em'
    },
}

export const options = [
    { name: '渠道名称', value: "" },
    { name: '骑士换电', value: 0 },
    { name: '美团', value: 1 }
]

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            workStatusKey: '',
            optionsVal: ""
        }
    }

    add = () => {
        this.props.dispatch({
            type: 'feeStandard/set',
            payload: {
                detail: {}
            }
        })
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
        this.props.dispatch({
            type: 'feeStandard/remove',
            payload: keys,
            success: () => {
                this.setState({ modalVisible: false })
            }
        })
    }

    getQueryData(reload) {
        const { keyWord, optionsVal } = this.state
        return {
            name: keyWord,
            channel: optionsVal,
            random: reload === 1 ? Math.random() : undefined
        }
    }

    search = (reload) => {
        // 收集参数，调用上层
        const data = this.getQueryData(reload)
        this.props.query(data)
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            keyWord: undefined,
            optionsVal: ""
        }, this.search)
    }

    render() {
        const { keyWord, modalVisible, optionsVal } = this.state
        const { keys, exportTitle, feeStandard: { tableDisplay }, loading } = this.props
        const loadingFlag = loading.effects['feeStandard/remove']
        return (
            <div className="filterPageMain">
                <Row style={styles.searchBox} type="flex" justify="space-between">
                    <Col style={styles.marginBottom1em} className="flex">
                        <Input onPressEnter={this.search} placeholder="输入收费名称关键字" style={styles.input} value={keyWord}
                               onChange={e => this.setState({ keyWord: e.target.value })}/>
                        <Select style={styles.select} value={optionsVal}
                                onChange={(val) => this.setState({ optionsVal: val, keyWord: undefined })}>
                            {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </Col>
                    <Col style={styles.marginBottom1em}>
                        <FilterBottons search={this.search} reset={this.reset}/>
                    </Col>
                </Row>
                <Row type="flex" justify="end">
                    <Col style={styles.marginBottom1em}>
                        <Button
                            type="primary"
                            style={styles.but}
                            onClick={() => this.props.toggleModal({ id: null })}
                            icon="plus"
                            className="opt-but"
                        >
                            添加
                        </Button>
                    </Col>
                    <Col style={styles.marginBottom1em}>
                        <Button
                            icon="close"
                            type="primary"
                            className="opt-but"
                            onClick={this.openModal}
                        >
                            删除
                        </Button>
                    </Col>
                </Row>
                <Modal
                    title="删除选项"
                    visible={modalVisible}
                    confirmLoading={loadingFlag}
                    maskClosable={false}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    确定要删除所选的选项吗？
                </Modal>
            </div>
        )
    }
}

export default IndexFilter

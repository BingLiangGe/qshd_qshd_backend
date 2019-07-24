import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Button, Modal } from "antd"
import Export from './export';


export const styles = {
    box: {
        marginLeft: "20%"
    },
    marginBt: {
        marginBottom: "20px",
    }
}

/**
 * 导出多项
 * @param exportList: PropTypes.Array : columns, btnName, exportTitle, QueryData: {} 如果有传了直接导出的时候获取这里的值, tableDisplay, keys, children
 * @param btnName: PropTypes.string
 * 
 */
class ExportMultiple extends Component {
    constructor(props) {
        super(props)
        this.state = {
            modalVisible: false,
        }
    }

    render() {
        const { btnName, exportList } = this.props
        const { modalVisible } = this.state
        const _this = this
        return (
            <div>
                <Button type="primary" icon="download" className="opt-but" onClick={() => this.setState({ modalVisible: true })}>{btnName || "导出"}</Button>
                <Modal
                    title={btnName || "导出"}
                    visible={modalVisible}
                    onOk={() => { }}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    {
                        exportList.map((item, index) => {
                            const type = item.childrenProps.type
                            const newProps = { ...item.childrenProps, ...{ ref: (ref) => this[`childrenRef_${type}`] = ref } }
                            return (
                                <div style={{ ...styles.box, ...index !== exportList.length - 1 ? styles.marginBt : {} }}>
                                    <Export
                                        columns={item.columns}
                                        btnName={item.btnName || "导出"}
                                        title={item.exportTitle}
                                        queryData={() => {
                                            let msg = {}
                                            if (item.QueryData && JSON.stringify(item.QueryData) !== "{}" && JSON.stringify(item.QueryData) !== "[]") {
                                                msg = item.QueryData
                                            } else {
                                                if (_this[`childrenRef_${type}`]) {
                                                    _this[`childrenRef_${type}`].validateFields((err, values) => {
                                                        msg = item.childrenHandle(values, item)
                                                    })
                                                }
                                                msg.type = type
                                            }

                                            return msg;
                                        }}
                                        tableDisplay={item.tableDisplay}
                                        ids={item.keys}
                                    >
                                        <item.children {...newProps} />
                                    </Export>
                                </div>
                            )
                        })
                    }
                </Modal>
            </div>
        )
    }
}

ExportMultiple.propTypes = {
    exportList: PropTypes.Array,
    btnName: PropTypes.string,
}

export default ExportMultiple
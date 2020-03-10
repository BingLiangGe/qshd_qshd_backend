import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Modal, Table } from "antd"

class DocDetailList extends Component {
    constructor(props) {
        super(props)
        this.state = {}
    }

    render() {
        const { visible, dispatch } = this.props

        return (
            <div>
                {
                    visible &&
                    <Modal
                        title={`快照`}
                        width="70%"
                        footer={null}
                        maskClosable={false}
                        visible={visible}
                        onCancel={() => {
                            this.setState({
                                docDetailVisible: false
                            })
                            dispatch({
                                type: "workOrderList/set",
                                payload: {
                                    lastDoorInfoList: []
                                }
                            })
                        }}
                    >
                        {/*<Table*/}
                        {/*    dataSource={lastDoorInfoList}*/}
                        {/*    columns={columns}*/}
                        {/*    pagination={false}*/}
                        {/*    loading={loading.effects[this.modalTableQeury]}*/}
                        {/*    {...props}*/}
                        {/*    rowKey="id"*/}
                        {/*/>*/}
                    </Modal>
                }
            </div>
        )
    }
}

DocDetailList.propTypes = {}

export default DocDetailList
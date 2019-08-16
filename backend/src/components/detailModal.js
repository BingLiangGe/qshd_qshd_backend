import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Modal, Row, Col } from "antd"


const styles = {
    textRight: {
        textAlign: "right",
    },
    textLeft: {
        textAlign: "left",
    },
    colItemLeft: {
        padding: "5px",
        fontSize: "1.1em",
        color: "#888",
    },
    colItemRight: {
        padding: "5px",
        fontSize: "1.1em",
        color: "#333",
        overflowWrap: "break-word",
    },
}

/**
 * 展示详情modal
 */
class detailModal extends Component {
    constructor(props) {
        super(props)
    }


    render() {
        const { title, onOkCallBack, onCancelCallBack, content, renderItem } = this.props
        console.log(renderItem);
        return (
            <div>
                {
                    renderItem ?
                        <Modal
                            title={title || "详情"}
                            visible={content}
                            onOk={() => onOkCallBack && onOkCallBack()}
                            onCancel={() => onCancelCallBack && onCancelCallBack()}
                            footer={null}
                        >

                            <div>
                                {
                                    Object.keys(renderItem).map(item => {
                                        return (
                                            <Row>
                                                <Col span={8} style={{ ...styles.colItemLeft, ...styles.textRight }}>{(item !== null ? item : "---") + ": "}</Col>
                                                <Col span={16} style={{ ...styles.colItemRight, ...styles.textLeft }}>{renderItem[item] !== null ? renderItem[item] : "---"}</Col>
                                            </Row>
                                        )
                                    })
                                }
                            </div>
                        </Modal>
                        : null
                }

            </div>
        )
    }
}

detailModal.propTypes = {
    noShow: PropTypes.Array,
    content: PropTypes.Object,
}

export default detailModal
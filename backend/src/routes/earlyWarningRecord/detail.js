import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Modal, Row, Col } from 'antd'
import moment from 'moment'

const styles = {
    detailBox: {
        textAlign: 'center',
        color: "#999",
    },
    rowContent: {
        marginBottom: '10px',
    },
    colContent: {
        textAlign: 'left',
        color: "#333",
    },
    titleContent: {
        textAlign: 'right',
    }
}

const detailRender = (record) =>
    [
        {
            name: "预警名称",
            value: record.warningName !== null ? record.warningName : "---",
        },
        {
            name: "预警类型",
            value: record.warningType === 1 ? "硬件故障" : record.warningType === 2 ? "软件故障" : "---",
        },
        {
            name: "级别",
            value: record.level === 1 ? "紧急" : record.level === 2 ? "常规" : "---",
        },
        {
            name: "处理人",
            value: record.informUser !== null ? record.informUser : "---",
        },
        {
            name: "预警状态",
            value: record.msgStatus === 0 ? "未处理" : record.msgStatus === 1 ? "处理中" : record.msgStatus === 2 ? "已处理" : "---",
        },
        {
            name: "预警时间",
            value: record.ctime ? moment(record.ctime).format("YYYY-MM-DD HH:mm:ss") : "---",
        },
        {
            name: "设备编号",
            value: record.sn !== null ? record.sn : "---",
        },
        {
            name: "位置信息",
            value: record.address !== null ? record.address : "---",
        },
        {
            name: "上报数据",
            value: record.reportNumber !== null ? record.reportNumber : "---",
        },
        {
            name: "预警值",
            value: record.warningNumber !== null ? record.warningNumber : "---",
        },
        {
            name: "接受时间",
            value: record.confirmCtime !== null ? moment(record.confirmCtime).format("YYYY-MM-DD HH:mm:ss") : "---",
        },
        {
            name: "预警解除时间",
            value: record.confirmEndtime !== null ? moment(record.confirmEndtime).format("YYYY-MM-DD HH:mm:ss") : "---",
        },
        {
            name: "处理时长",
            value: record.msgDuration !== null ? record.msgDuration + "小时" : "---",
        },
        {
            name: "原因",
            value: record.causes !== null ? record.causes : "---",
        },
        {
            name: "处理结果",
            value: record.result !== null ? record.result : "---",
        },
        {
            name: "改善意见",
            value: record.proposal !== null ? record.proposal : "---",
        },
    ]

class Detail extends Component {
    constructor(props) {
        super(props);
    }

    render() {
        const { detailMsg, toggleModal } = this.props;
        return (
            <div>
                <Modal
                    title="预警详情"
                    visible={JSON.stringify(detailMsg) !== "{}"}
                    onCancel={() => toggleModal({})}
                    footer={null}
                >
                    <div style={styles.detailBox}>
                        {
                            detailRender(detailMsg).map(item => (
                                <Row style={styles.rowContent}>
                                    <Col span={6} style={styles.titleContent}>{item.name}:</Col>
                                    <Col offset={1} span={17} style={styles.colContent}>{item.value}</Col>
                                </Row>
                            ))
                        }
                    </div>
                </Modal>
            </div>
        );
    }
}

Detail.propTypes = {

};

export default Detail;
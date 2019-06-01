import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Modal } from 'antd'
import moment from 'moment'

const styles = {
    detailBox: {
        textAlign: 'center',
        color: "#999",
    },
    colContent: {
        textAlign: 'left',
        color: "#333",
    }
}

const detailMsg = (record) =>
    [
        {
            name: "预警名称",
            value: record.warningName !== null ? record.warningName : "---",
        },
        {
            name: "预警类型",
            value: record.type === 1 ? "硬件故障" : record.type === 2 ? "软件故障" : "---",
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
            value: record.warningType === 0 ? "未处理" : record.warningType === 1 ? "处理中" : record.warningType === 2 ? "已处理" : "---",
        },
        {
            name: "预警时间",
            value: record.begin ? moment(record.begin).format("YYYY-MM-DD HH:mm:ss") : "---",
        },
        {
            name: "设备编号",
            value: record.warningName !== null ? record.informUser : "---",
        },
        {
            name: "位置信息",
            value: record.warningName !== null ? record.informUser : "---",
        },
        {
            name: "上报数据",
            value: record.warningName !== null ? record.informUser : "---",
        },
        {
            name: "预警值",
            value: record.number !== null ? record.number : "---",
        },
        {
            name: "接受时间",
            value: record.warningName,
        },
        {
            name: "预警解除时间",
            value: record.end ? moment(record.end).format("YYYY-MM-DD HH:mm:ss") : "---",
        },
        {
            name: "处理时长",
            value: record.warningName !== null ? record.informUser : "---",
        },
        {
            name: "原因",
            value: record.warningName !== null ? record.informUser : "---",
        },
        {
            name: "处理结果",
            value: record.warningName !== null ? record.informUser : "---",
        },
        {
            name: "改善意见",
            value: record.warningName !== null ? record.informUser : "---",
        },
    ]

class detail extends Component {
    constructor(props) {
        super(props);
    }

    render() {
        const { detail, dispatch } = this.props;

        return (
            <div>
                <Modal
                    title="预警详情"
                    visible={JSON.stringify(detail) !== "{}"}
                    onCancel={() => dispatch({ type: "earlyWarningRecord/set", payload: { detail: {} } })}
                    footer={null}
                >
                    <div style={styles.detailBox}>
                        {
                            detailMsg(detail).map(item => (
                                <Row>
                                    <Col span={6}>{item.name}:</Col>
                                    <Col style={styles.colContent}>{item.value}</Col>
                                </Row>
                            ))
                        }
                    </div>
                </Modal>
            </div>
        );
    }
}

detail.propTypes = {

};

export default detail;
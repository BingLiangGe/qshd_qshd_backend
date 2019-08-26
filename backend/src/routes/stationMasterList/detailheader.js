import React, { Component, PropTypes } from 'react'
import { Row, Col } from "antd"

export const styles = {
    box: {

    },
    boxCol: {
        textAlign: "center",
        marginBottom: "30px",
    },
    title: {
        marginBottom: "10px",
        color: "#3E87C0",
    },
}

class Detailheader extends Component {
    constructor(props) {
        super(props)

    }

    render() {
        const { detailMsg } = this.props

        return (
            <Row style={styles.box}>
                <Col style={styles.boxCol} span={8}>
                    <div style={styles.title}>名称</div>
                    <div>{detailMsg.name || "---"}</div>
                </Col>
                <Col style={styles.boxCol} span={8}>
                    <div style={styles.title}>身份证号码</div>
                    <div className="overflow_wrap">{detailMsg.cardNo || "---"}</div>
                </Col>
                <Col style={styles.boxCol} span={8}>
                    <div style={styles.title}>手机号</div>
                    <div>{detailMsg.mobile || "---"}</div>
                </Col>
                <Col style={styles.boxCol} span={8}>
                    <div style={styles.title}>申请时间</div>
                    <div>{detailMsg.ctime || "---"}</div>
                </Col>
                <Col style={styles.boxCol} span={8}>
                    <div style={styles.title}>审核时间</div>
                    <div>{detailMsg.auditTime || "---"}</div>
                </Col>
                <Col style={styles.boxCol} span={8}>
                    <div style={styles.title}>返利额度</div>
                    <div>{detailMsg.rebate || "0"}</div>
                </Col>
                <Col style={styles.boxCol} span={8}>
                    <div style={styles.title}>总邀请人数</div>
                    <div>{detailMsg.totalInvitation || "0"}</div>
                </Col>
                <Col style={styles.boxCol} span={8}>
                    <div style={styles.title}>失效人数</div>
                    <div>{detailMsg.invalidNumber || "0"}</div>
                </Col>
                <Col style={styles.boxCol} span={8}>
                    <div style={styles.title}>返利人数</div>
                    <div>{detailMsg.rebateNumber || "0"}</div>
                </Col>
            </Row>
        )
    }
}

Detailheader.propTypes = {

}

export default Detailheader
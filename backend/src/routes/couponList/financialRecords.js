import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Row, Col } from "antd"

const styles = {
    cols: {
        marginBottom: "10px",
        height: "80px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-around",
    },
    div: {
        textAlign: "center",
        fontWeight: "bold",
        fontSize: "1.5em",
    }
}

class FinancialRecords extends Component {
    constructor(props) {
        super(props)
        this.state = {

        }
    }

    renderColName = (item) => {
        let name = ""
        switch (item) {
            case "totalGrant":
                name = "累计发放"
                break
            case "totalUse":
                name = "累计使用"
                break
            case "todayGrent":
                name = "本日发放"
                break
            case "todayUse":
                name = "本日使用"
                break
            case "financialConversion":
                name = "财务折算"
                break
            case "todayFinancialConversion":
                name = "本日财务折算"
                break
            case "conversionRate":
                name = "使用转化率"
                break
            case "todayConversionRate":
                name = "本日使用转化率"
                break
        }
        return name
    }

    render() {
        const { detailData } = this.props
        return (
            <div>
                <div>财务记录</div>
                <div style={{ minHeight: "200px" }}>
                    <Row>
                        {
                            detailData && Object.keys(detailData).map(item => {
                                return (
                                    <Col span="6" style={styles.cols}>
                                        <div style={styles.div}>
                                            {this.renderColName(item)}
                                        </div>
                                        <div style={styles.div}>{detailData[item]}</div>
                                    </Col>
                                )
                            })
                        }
                    </Row>
                </div>
            </div>
        )
    }
}

FinancialRecords.propTypes = {

}

export default FinancialRecords
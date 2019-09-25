/**
 * Created by C:\Users\admin on 2019/09/21.
 */

import React, { Component } from 'react'
import { Button, Modal, message, Row, Col } from 'antd'
import Pc from "../../components/permissionControl"
import Export from '../../components/export'
import { columns } from './table'


export const styles = {
    filterTitle: {
        fontSize: "1.2em",
        color: "#333",
        textAlign: "center"
    },
    filterContent: {
        fontSize: "2.5em",
        color: "#333",
        fontWeight: "bold",
        padding: "0.8em 0",
        textAlign: "center"
    }
}

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {}
    }

    render() {
        const { key, workStatusKey, modalVisible } = this.state
        const { keys, exportTitle, agentBusinessIncome: { tableDisplay, queryData }, queryParams } = this.props
        return (
            <div className="filterPageMain">
                <Row type="flex" justify="space-around">
                    <Col>
                        <Row>
                            <Col style={styles.filterTitle}>上月总收入</Col>
                            <Col
                                style={styles.filterContent}>&yen; {queryData && queryData.lastMonth ? queryData.lastMonth : 0}</Col>
                        </Row>
                    </Col>
                    <Col>
                        <Row>
                            <Col style={styles.filterTitle}>本月总收入</Col>
                            <Col
                                style={styles.filterContent}>&yen; {queryData && queryData.thisMonth ? queryData.thisMonth : 0}</Col>
                        </Row>
                    </Col>
                </Row>
                <div style={{ textAlign: "right" }}>
                    <Export
                        columns={columns}
                        title={exportTitle}
                        queryData={queryParams}
                        tableDisplay={tableDisplay}
                        ids={keys}
                    />
                </div>
            </div>
        )
    }
}

export default IndexFilter

/**
 * Created by appAuthor on appTime.
 */

import React, { Component } from 'react'
import { Button, Modal, message, Row, Col } from 'antd'
import Pc from "../../components/permissionControl"

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {}
    }

    search = () => {
        const { query } = this.props
        query && query({ random: Math.random() })
    }

    render() {

        return (
            <div style={{ marginBottom: "1em" }}>
                <Row type="flex" justify="end" gutter={4}>
                    <Col>
                        <Pc url="/sysConfPackage/add">
                            <Button
                                type="primary"
                                onClick={() => this.props.toggleModal({ id: null })}
                                icon="plus"
                                className="opt-but"
                            >
                                添加新用户组
                            </Button>
                        </Pc>
                    </Col>
                </Row>
            </div>
        )
    }
}

export default IndexFilter

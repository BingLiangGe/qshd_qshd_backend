/**
 * Created by C:\Users\admin on 2020/02/28.
 */

import React, { Component } from 'react'
import { Button, message, Row, Col } from 'antd'
import Pc from "../../components/permissionControl"
import { api } from '@/services/workOrderClassManage'


class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            key: ''
        }
    }

    render() {
        const { keys, exportTitle, workOrderClassManage: { tableDisplay } } = this.props
        return (
            <div className="filterPageMain">
                <Row type="flex" justify="end" gutter={4}>
                    <Col>
                        <Pc url={api.add}>
                            <Button
                                type="primary"
                                onClick={() => this.props.toggleModal({ id: null })}
                                icon="plus"
                                className="opt-but"
                            >
                                创建部门
                            </Button>
                        </Pc>
                    </Col>
                </Row>
            </div>
        )
    }
}

export default IndexFilter

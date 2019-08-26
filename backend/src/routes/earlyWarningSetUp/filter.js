/**
 * Created by C:\Users\admin on 2019/05/31.
 */

import React, { Component } from 'react';
import { Button, Row, Col } from 'antd';
import { api } from '../../services/earlyWarningSetUp'
import Pc from "../../components/permissionControl";
import FillterComponent from "@/components/pages/FillterComponent"


export const options = [
    { name: '预警标题', value: 'warningName' },
];

export const workStatus = [
    { name: '类型', value: '' },
    { name: '硬件故障', value: 1 },
    // { name: '软件故障', value: 2 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'warningName',
        };
    }

    render() {
        const { key } = this.state;
        const { keys, exportTitle, earlyWarningSetUp: { tableDisplay } } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                    }}
                    searchButtons={{ searchCallBack: this.props.query }}
                    workStatusList={[
                        {
                            key: "type",
                            options: workStatus,
                            initKey: "",
                        },
                    ]}
                />
                <Row gutter={2} type="flex" justify="end" style={{ padding: "0 1em" }}>
                    <Col>
                        <Pc url={api.create}>
                            <Button
                                type="primary"
                                onClick={() => this.props.toggleModal({ id: null })}
                                icon="plus"
                                className="opt-but"
                            >创建预警</Button>
                        </Pc>
                    </Col>
                </Row>
            </div>
        );
    }
}

export default IndexFilter;

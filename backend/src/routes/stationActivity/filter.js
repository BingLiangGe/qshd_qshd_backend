/**
 * Created by C:\Users\admin on 2019/05/27.
 */

import React, { Component } from 'react';
import { Button, Row, Col } from 'antd';
import Pc from "../../components/permissionControl";
import { api } from "../../services/stationActivity"
import FillterComponent from "@/components/pages/FillterComponent"

const styles = {
    but: {
        marginRight: '1em'
    },
    s: {
        float: 'right'
    },
}

export const options = [
    { name: '活动名称', value: 'name' },
    // { name: '活动地区', value: 'city' },
];

export const workStatus = [// 1 待审核  2 待上线 3 已上线 4 已结束 5 已拒绝
    { name: '活动状态', value: '' },
    { name: '待审核', value: 1 },
    { name: '待上线', value: 2 },
    { name: '已上线', value: 3 },
    { name: '已结束', value: 4 },
    { name: '已拒绝', value: 5 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'name',
        };
    }

    render() {
        const { key } = this.state;
        const { keys, exportTitle, stationActivity: { tableDisplay } } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                    }}
                    searchDateRange={{}}
                    searchButtons={{ searchCallBack: this.props.query, beginParamName: "startTime" }}
                    workStatusList={[
                        {
                            key: "status",
                            options: workStatus,
                            initKey: "",
                        },
                    ]}
                />

                <Row gutter={4} type="flex" justify="end">
                    <Col>
                        <Pc url={api.create}>
                            <Button
                                type="primary"
                                style={styles.but}
                                onClick={() => this.props.add()}
                                icon="plus"
                                className="opt-but"
                            >
                                添加活动
						</Button>
                        </Pc>
                    </Col>
                </Row>
            </div>
        );
    }
}

export default IndexFilter;

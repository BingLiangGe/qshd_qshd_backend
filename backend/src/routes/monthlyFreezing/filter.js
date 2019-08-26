/**
 * Created by C:\Users\admin on 2018/12/29.
 */

import React, { Component } from 'react';
import { Button, Row, Col } from 'antd';
import PermissionControl from '../../components/permissionControl';
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"

const styles = {
    main: {
        margin: "1em 0",
        minHeight: "5em",
    },
    main2: {
        // marginBottom: '1em'
    },
    but: {
        marginRight: '1em'
    },
    rd: {
        float: 'right',
        paddingTop: '10px',
        paddingRight: '1em'
    },
};

export const workStatus1 = [//0 待开始 1 已结束 2进行中
    { name: '进行状态', value: '' },
    { name: '待开始', value: 3 },
    { name: '已结束', value: 1 },
    { name: '进行中', value: 2 },
];

let workStatus2 = [
    { name: '活动地区', value: '' },
    { name: '全地区', value: '全地区' },
];

export const options = [
    { name: '用户呢称', value: 'userName' },
    { name: '用户ID', value: 'userId' }
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'userName',
        };
    }

    render() {
        const { key } = this.state;
        const { keys, status, monthlyFreezing: { tableDisplay, list, cityMsg } } = this.props;
        if (cityMsg && cityMsg.length) {
            workStatus2 = [...workStatus2, ...cityMsg];
        }
        return (
            <div style={status === 1 ? styles.main2 : styles.main}>
                {
                    cityMsg && (cityMsg.length > 1) ?
                        <FillterComponent
                            searchInput={
                                status === 1 ? {
                                    options,
                                    key,
                                    onInputChange: (e, that) => { that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) }) }
                                }
                                    : false
                            }
                            searchDateRange={{}}
                            searchButtons={{ searchCallBack: this.props.query, beginParamName: "beginTime" }}
                            workStatusList={[
                                {
                                    key: "city",
                                    options: workStatus2,
                                    initKey: "",
                                },
                                status === 1 ? null :
                                    {
                                        key: "stat",
                                        options: workStatus1,
                                        initKey: "",
                                    }
                            ]}
                        />
                        : null
                }
                {status === 1 ? null :
                    <Row gutter={4} type="flex" justify="end">
                        <Col>
                            <PermissionControl url="/sysConfPackage/add">
                                <Button
                                    type="primary"
                                    onClick={() => this.props.add()}
                                    icon="plus"
                                    className="opt-but"
                                >
                                    新增
						</Button>
                            </PermissionControl>
                        </Col>
                    </Row>
                }

            </div>
        );
    }
}

export default IndexFilter;

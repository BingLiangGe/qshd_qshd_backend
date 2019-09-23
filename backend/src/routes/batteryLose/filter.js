/**
 * Created by C:\Users\CH_Wang on 2018/10/29.
 */

import React, { Component } from 'react';
import { Button, message, Row, Col } from 'antd';
import Pc from "../../components/permissionControl";
import { api } from "../../services/batteryLose";
import FillterComponent from "@/components/pages/FillterComponent"
import { keyInputChange } from "../../utils/util"


export const options = [
    { name: '订单号', value: 'orderNo' },
    { name: '用户ID', value: 'userId' },
    { name: '用户昵称', value: 'userName' },
    { name: '电池SN码', value: 'sno' },
];

export const workStatus = [
    { name: '设备状态', value: '' },
    { name: '正常', value: 8 },
    { name: '故障', value: 6 },
    { name: '告警', value: 9 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'orderNo',
        };
    }

    showRestoreModal = () => {
        const { keys, modalToggle, batteryLose: { list }, dispatch } = this.props
        if (!keys.length) {
            message.warning("请先选择订单!")
            return
        }
        const record = list.filter(_ => _.id === keys[0])[0]
        new Promise(resolve => {
            dispatch({
                type: "batteryLose/getApplyDetail",
                payload: record.orderNo,
                resolve
            })
        }).then(res => {
            modalToggle({ args: res, pageType: 1 })
        })

    }

    render() {
        const { key } = this.state;
        const { keys, exportTitle, batteryLose: { tableDisplay } } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                        onInputChange: (e, that) => { that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) }) }
                    }}
                    searchDateRange={{}}
                    searchButtons={{ searchCallBack: this.props.query }}
                />
                <Row type="flex" justify="end">
                    <Col>
                        <Pc url={api.apply}>
                            <Button onClick={this.showRestoreModal} className="opt-but">恢复账号</Button>
                        </Pc>
                    </Col>
                </Row>
            </div >
        );
    }
}

export default IndexFilter;

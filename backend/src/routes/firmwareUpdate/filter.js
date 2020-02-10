/**
 * Created by C:\Users\admin on 2019/03/22.
 */

import React, { Component } from 'react';
import { Button, Modal, message, Radio, Row, Col } from 'antd';
import PermissionControl from '../../components/permissionControl';
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"

const RadioGroup = Radio.Group;
const RadioButton = Radio.Button;

const styles = {
    but: {
        marginRight: '1em'
    },
    s: {
        float: 'right'
    },
    rd: {
        float: 'right',
        paddingTop: '10px',
        paddingRight: '1em'
    },
};

export const options = [
    { name: '固件ID', value: 'id' },
    { name: '版本名称', value: 'name' },
    { name: '版本号', value: 'version' },
];

export const workStatus = [
    { name: '全部', value: '' },
    { name: '柜子apk', value: 0 },
    { name: '单元仓固件', value: 1 },
    { name: '消防固件', value: 2 },
    { name: '系统固件', value: 3 },
    { name: '水泵固件', value: 4 },
    { name: '二代电池2G模块', value: 5 },
    { name: '二代电池BMS', value: 6 },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'id',
            workStatusKey: '',
        };
    }

    openModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) {
            this.setState({ modalVisible: true });
        } else {
            message.warn('请选择要删除的选项');
        }
    }

    delete = () => {
        const { keys, dispatch } = this.props;
        dispatch({
            type: "firmwareUpdate/remove",
            payload: keys,
            callback: () => {
                this.props.select([])
                this.setState({ modalVisible: false });
            }
        })
    }

    render() {
        const { key, workStatusKey, modalVisible } = this.state;
        const { keys, exportTitle, firmwareUpdate: { tableDisplay }, loading } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    ref={ref => this.fillterComponentRef = ref}
                    searchInput={{
                        options,
                        key,
                        onInputChange: (e, that) => { that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "id" }) }) }
                    }}
                    searchDateRange={{}}
                    searchButtons={{ searchCallBack: this.props.query, resetCallBack: () => { this.setState({ workStatusKey: '' }) } }}
                    otherParams={{ type: workStatusKey }}
                />
                <Row>
                    <Col xs={24} sm={24} md={18} lg={18}>
                        <RadioGroup value={workStatusKey} onChange={v => this.setState({ workStatusKey: v.target.value }, () => { this.props.select([]); this.fillterComponentRef.search(1) })}>
                            {workStatus.map(o => <RadioButton value={o.value}>{o.name}</RadioButton>)}
                        </RadioGroup>
                    </Col>
                    <Col xs={24} sm={12} md={6} lg={6} style={{ textAlign: window.innerWidth > 999 ? "right" : "left" }}>
                        <PermissionControl url="/device/cabinet/ota/package/create">
                            <Button onClick={this.props.new} style={styles.but} icon="plus" className="opt-but">添加</Button>
                        </PermissionControl>
                        <PermissionControl url="/device/cabinet/ota/package/delete">
                            <Button
                                onClick={this.openModal}
                                icon="delete"
                                className="opt-but"
                                loading={loading.effects["firmwareUpdate/remove"]}
                            >
                                删除
						</Button>
                        </PermissionControl>
                    </Col>
                </Row>
                {/* <div style={{ ...styles.rd, width: "100%" }}>

                    <div style={{ float: "left" }}>
                        <RadioGroup value={workStatusKey} onChange={v => this.setState({ workStatusKey: v.target.value }, () => {  this.props.select([]); this.fillterComponentRef.search() })}>
                            {workStatus.map(o => <RadioButton value={o.value}>{o.name}</RadioButton>)}
                        </RadioGroup>
                    </div>
                    <div style={styles.s}>
                        <PermissionControl url="/device/cabinet/ota/package/create">
                            <Button onClick={this.props.new} style={styles.but} icon="plus" className="opt-but">添加</Button>
                        </PermissionControl>
                        <PermissionControl url="/device/cabinet/ota/package/delete">
                            <Button
                                onClick={this.openModal}
                                icon="delete"
                                className="opt-but"
                                loading={loading.effects["firmwareUpdate/remove"]}
                            >
                                删除
						</Button>
                        </PermissionControl>
                    </div>
                </div> */}
                <Modal
                    title="删除选项"
                    visible={modalVisible}
                    confirmLoading={loading.effects["firmwareUpdate/remove"]}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                    centered={true}
                >
                    <div style={{ textAlign: "center" }}>
                        确定要删除所选的固件ID为:<br /> {
                            keys.map((item, idx) => {
                                return (
                                    <span>
                                        <span style={{ color: "red" }}>{item}</span><span>{idx !== keys.length - 1 ? " , " : ""}</span>
                                    </span>
                                )
                            })
                        } <br />吗？
                    </div>
                </Modal>
            </div>
        );
    }
}

export default IndexFilter;

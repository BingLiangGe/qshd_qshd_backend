
import React, { Component } from 'react';
import { Link } from 'dva/router';
import { Button, Modal, message, Row, Col } from 'antd';
import AreaSelect from '../../components/areaSelect';
import Pc, { isReleaseVersion } from '../../components/permissionControl';
import { api as agentApi } from '../../services/agent';
import { connect } from 'dva';
import Export from '../../components/export';
import { columns } from './table';
import FillterComponent from "@/components/pages/FillterComponent"

const styles = {
    but: {
        marginRight: '1em'
    },
    tie: {
        fontSize: '18px',
        paddingLeft: '15px',
        paddingBottom: "0.5em",
        display: 'inline-block'
    },
};


const agentNameList = [
    { name: '代理商名称', value: 'name' },
];
const statusList = [
    { name: '请选择代理商状态', value: '' },
    { name: '等待分配', value: '1' },
    { name: '正常', value: '2' },
    { name: '暂停运营', value: '3' }
];

@connect(({ app }) => ({ user: app.user }))
class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key1: 'name',
            isReleaseVersion: false,
        };
    }

    delete = () => {
        this.setState({ modalVisible: false });
        this.props.sureDelete();
    }
    openModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) this.setState({ modalVisible: true });
        else message.warning('请选择要删除的运营商');
    }

    render() {
        const { key1, modalVisible, } = this.state;
        const { user: { permissions = [] }, exportTitle, keys, tableDisplay } = this.props;
        const isRelease = isReleaseVersion(permissions, agentApi.querybase)
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options: agentNameList,
                        key: key1,
                    }}
                    searchButtons={{
                        searchCallBack: this.props.query,
                    }}
                    workStatusList={isRelease ? [
                        {
                            key: "status",
                            options: statusList,
                            initKey: "",
                        },
                        {
                            key: "streetSelector",
                            initKey: "",
                        },
                    ] : null}
                />
                <Row type="flex" justify="space-between">
                    <Col>
                        <h3 style={styles.tie}>代理商列表</h3>
                    </Col>
                    <Col >
                        <Link to="/agentList/add">
                            <Button
                                style={styles.but}
                                icon="plus"
                                className="opt-but"
                            >
                                添加
							</Button>
                        </Link>
                        <Button onClick={this.openModal} icon="delete" className="opt-but">删除</Button>
                    </Col>
                </Row>
                <Modal
                    title="删除代理商"
                    visible={modalVisible}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    确定要删除选中的代理商？
				</Modal>
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;

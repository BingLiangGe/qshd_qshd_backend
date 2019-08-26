
import React, { Component } from 'react';
import { Link } from 'dva/router';
import { Button, Modal, message, Row, Col } from 'antd';
import AreaSelect from '../../components/areaSelect';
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

const options1 = [
    { name: '运营商名称', value: 'name' },
];
const options2 = [
    { name: '请选择运营商状态', value: '' },
    { name: '等待分配', value: '1' },
    { name: '正常', value: '2' },
    { name: '暂停运营', value: '3' }
];

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key1: 'name',
        };
    }

    delete = () => {
        const { keys } = this.props;
        this.setState({ modalVisible: false });
        this.props.sureDelete(keys);
    }
    openModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) this.setState({ modalVisible: true });
        else message.warning('请选择要删除的运营商');
    }

    render() {
        const { key1, modalVisible } = this.state;
        const { keys, exportTitle } = this.props;
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options: options1,
                        key: key1,
                    }}
                    searchButtons={{
                        searchCallBack: this.props.query,
                    }}
                    exportObj={{ columns, exportTitle, ids: keys }}
                    workStatusList={[
                        {
                            key: "status",
                            options: options2,
                            initKey: "",
                        },
                        {
                            key: "streetSelector",
                            initKey: "",
                        },
                    ]}
                />
                <Row type="flex" justify="space-between">
                    <Col>
                        <h3 style={styles.tie}>运营商列表</h3>
                    </Col>
                    <Col>
                        <Link to="/operatorList/add">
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
                    title="删除运营商"
                    visible={modalVisible}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    确定要删除选中的运营商？
				</Modal>
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;

/**
 * 按原型只有一个新建按钮
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Button, Modal, Input, message, Row, Col } from 'antd';
import { defaultData } from '../../services/productType';
import Export from '../../components/export';
import { columns } from './table';
import PermissionControl from '../../components/permissionControl';
import FilterBottons from "@/components/FilterBottons"

const styles = {
    bv: {
        textAlign: 'right',
        margin: '1em 0'
    },
    but: {
        marginLeft: '1em'
    },
    s: {
        float: 'right'
    }
};

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            modalVisible: false
        };
    }

    delete = () => {
        const { keys } = this.props;
        this.setState({ modalVisible: false });
        this.props.delete(keys);
    }

    openModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) this.setState({ modalVisible: true });
        else {
            message.warning('请选择要删除的产品品类');
        }
    }

    search = () => {
        // 收集参数，调用上层
        const { keyWord } = this.state;
        this.props.query({
            ...defaultData.query,
            query: {
                name: keyWord
            }
        });
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            keyWord: ''
        });
        this.props.query({
            ...defaultData.query
        });
    }

    render() {
        const { keyWord } = this.state;
        const { exportTitle, keys } = this.props;
        return (
            <div>
                <Row>
                    <Col xs={24} sm={10} md={6} lg={6}>
                        <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={e => this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })} />
                    </Col>
                    <Col xs={24} sm={14} md={18} lg={18} style={window.innerWidth <= 768 ? { textAlign: "left", marginTop: "1em" } : { textAlign: "right" }}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </Col>
                </Row>
                <div style={styles.bv}>
                    <Export
                        columns={columns}
                        title={exportTitle}
                        queryData={{ name: keyWord }}
                        ids={keys}
                    />
                    <PermissionControl url="/product/productCategory/add">
                        <Button onClick={this.props.new} icon="plus" className="opt-but">添加</Button>
                    </PermissionControl>
                    <PermissionControl url="/product/productCategory/delete">
                        <Button
                            onClick={this.openModal}
                            icon="delete"
                            style={styles.but}
                            className="opt-but"
                        >
                            删除
						</Button>
                    </PermissionControl>
                </div>
                <Modal
                    title="删除选中品类"
                    visible={this.state.modalVisible}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    确定要删除选中的品类吗？
				</Modal>
            </div >
        );
    }
}

Filter.propTypes = {

};

export default Filter;

/**
 * 按原型只有一个新建按钮
 */
import React, { Component } from 'react';
import { Button, Input, Modal, message } from 'antd';
import { defaultData } from '../../services/serviceMode';
import Export from '../../components/export';
import { columns } from './table';
import FilterBottons from "@/components/FilterBottons"

const styles = {
    main: {
        margin: '1em 0'
    },
    bv: {
        textAlign: 'right',
        marginTop: '1em'
    },
    input: {
        width: '30%'
    },
    but: {
        marginRight: '1em'
    },
    s: {
        float: 'right'
    }
};

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            keyWord: ''
        };
    }

    getQueryData() {
        const { keyWord } = this.state;
        return { modeName: keyWord };
    }

    delete = () => {
        const { keys } = this.props;
        this.setState({ modalVisible: false });
        this.props.delete(keys);
    }

    openModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) {
            this.setState({ modalVisible: true });
        } else {
            message.warn('请选择要删除的收费模式');
        }
    }

    change = e => {
        this.setState({ keyWord: e.target.value });
    }

    search = () => {
        // 收集参数，调用上层
        this.props.query({
            ...defaultData.query,
            query: this.getQueryData()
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
        const { keyWord, modalVisible } = this.state;
        const { keys, exportTitle } = this.props;
        return (
            <div style={styles.main}>
                <div>
                    <Input onPressEnter={this.search} placeholder="输入收费名称关键字" style={styles.input} value={keyWord} onChange={this.change} />
                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
                <div style={styles.bv}>
                    <Export
                        columns={columns}
                        title={exportTitle}
                        queryData={this.getQueryData()}
                        ids={keys}
                    />
                    <Button
                        type="primary"
                        style={styles.but}
                        onClick={this.props.add}
                        icon="plus"
                        className="opt-but"
                    >
                        添加
					</Button>
                    <Button
                        icon="close"
                        type="primary"
                        className="opt-but"
                        onClick={this.openModal}
                    >
                        删除
					</Button>
                </div>
                <Modal
                    title="删除选中的收费模式"
                    visible={modalVisible}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    确定要删除选中的收费模式吗？
				</Modal>
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;

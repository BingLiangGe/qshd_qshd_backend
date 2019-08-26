/**
 * 搜索和重置
 */
import React, { Component } from 'react';
import { Button, Input, Modal, message, Radio, Row, Col } from 'antd';
import OperatorModal from '../device/operatorModal';
import { defaultData, assign } from '../../services/deviceLaunchArea';
import Export from '../../components/export';
import { columns } from './table';
import FilterBottons from "@/components/FilterBottons"

const RadioButton = Radio.Button;
const RadioGroup = Radio.Group;

const styles = {
    marginBottom1em: {
        marginBottom: "1em"
    },
    main: {
        margin: '1em 0'
    },
    bv: {
        textAlign: 'right',
        marginTop: '1em'
    },
    input: {
        width: '15em'
    },
    but: {
        marginRight: '1em'
    },
    s: {
        float: 'right'
    },
    l: {
        float: 'left'
    }
};

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            keyWord: '',
            operatorVisible: false,
            selfOperating: 'z'
        };
    }

    getQueryData() {
        let { selfOperating } = this.state;
        const { keyWord } = this.state;
        selfOperating = selfOperating === 'z';
        return keyWord ? { name: keyWord, selfOperating } : { selfOperating };
    }

    delete = () => {
        const { keys } = this.props;
        this.setState({ modalVisible: false });
        this.props.delete(keys, this.getQueryData());
    }

    openModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) this.setState({ modalVisible: true });
        else message.warning('请选择要删除的投放点');
    }

    change = e => {
        this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") });
    }

    search = () => {
        // 收集参数，调用上层
        this.props.query({
            ...defaultData.query,
            query: this.getQueryData()
        });
    }

    search2 = () => {
        // 收集参数，调用上层
        this.props.query({
            ...defaultData.query,
            current: 1,
            query: this.getQueryData()
        });
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            keyWord: ''
        }, this.search);
    }

    render() {
        const { keyWord, modalVisible, operatorVisible, selfOperating } = this.state;
        const { keys, exportTitle } = this.props;
        return (
            <div className="filterPageMain">
                <Row type="flex" justify="space-between">
                    <Col style={styles.marginBottom1em}>
                        <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={this.change} />
                    </Col>
                    <Col style={styles.marginBottom1em}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </Col>
                </Row>
                <Row type="flex" justify="space-between">
                    <Col>
                        <RadioGroup defaultValue={selfOperating} style={styles.l} onChange={e => this.setState({ selfOperating: e.target.value }, this.search2)}>
                            <RadioButton value="z">自运营</RadioButton>
                            <RadioButton value="d">代运营</RadioButton>
                        </RadioGroup>
                    </Col>
                    <Col>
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
                        <Button onClick={this.openModal} icon="delete" className="opt-but" >删除</Button>
                    </Col>
                </Row>
                <Modal
                    title="删除选中的投放点"
                    visible={modalVisible}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    确定要删除选中的投放点吗？
				</Modal>
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;

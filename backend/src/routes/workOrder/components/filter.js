/**
 * 按原型只有一个新建按钮
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { routerRedux } from 'dva/router';
import { Button, Input, Modal, Select, DatePicker, Radio, message } from 'antd';
import { remove } from '../../../services/workOrder';
import { isSuccess } from '../../../configs/error';
import Export from '../../../components/export';
import { columns } from './table';
import FilterBottons from "@/components/FilterBottons"

const RadioButton = Radio.Button;
const RadioGroup = Radio.Group;
const Option = Select.Option;

const styles = {
    main: {
        margin: '1em 0'
    },
    bv: {
        float: 'right'
    },
    select: {
        width: '12em'
    },
    rp: {
        display: 'inline-block',
        width: '200px',
        borderLeft: '1px solid #ccc',
        paddingLeft: '10px'
    },
    input: {
        width: '10em',
        margin: '0 1em'
    },
    dr: {
        display: 'inline-block',
        paddingLeft: '1em',
        borderLeft: '1px solid #ccc'
    },
    but: {
        marginRight: '1em'
    },
    s: {
        float: 'right'
    },
    rd: {
        marginTop: '2em'
    }
};
const keyOption = [
    { key: 'mac', value: '设备MAC' },
    { key: 'id', value: '工单号' }
];
const statusOptions = [
    { name: '待受理', value: 1 },
    { name: '已受理', value: 2 },
    { name: '待处理', value: 5 },
    { name: '受理中', value: 6 },
    { name: '已完成', value: 3 },
    { name: '已关闭', value: 4 },
];

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'mac',
            keyWord: '',
            status: props.location.query.status ? parseInt(props.location.query.status) : 1,
        };
    }

    getQueryData() {
        const { keyWord, key, status } = this.state;
        const data = { status };
        if (keyWord) data[key] = keyWord;
        return data;
    }

    changeRadio = e => {
        // 发起请求
        this.setState({ status: e.target.value }, this.search);
    }

    search = (v) => {
        const { location: { pathname }, dispatch } = this.props;
        const query = this.getQueryData();
        if (v) query.reflesh = Math.random();
        console.log('query', query);
        dispatch(routerRedux.push({
            pathname, query
        }));
    }

    // 添加工单
    add = () => {
        const { dispatch } = this.props;
        dispatch({
            type: 'workOrder/showModal',
        });
    }

    showDelModal = () => {
        const { keys } = this.props;
        if (!keys || !keys.length) {
            message.warn('请先选中要删除的工单!');
            return;
        }
        this.setState({
            delVisible: true,
        });
    }

    delete = async () => {
        const { keys } = this.props;
        const res = await remove(keys);
        if (isSuccess(res)) {
            this.setState({ delVisible: false });
            this.search(1);
        }
    }


    reset = () => {
        // 清理参数，调用上层
        this.setState({
            key: 'mac',
            keyWord: '',
            status: 1,
        }, this.search);
    }

    render() {
        const { key, keyWord, dateRange, delVisible } = this.state;
        const { importKeyWord, exportTitle, keys } = this.props;
        return (
            <div style={styles.main}>
                <div>
                    <Select style={styles.select} value={key} onChange={(key) => this.setState({ key })}>
                        {keyOption.map(o => <Option value={o.key}>{o.value}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={(e) => this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })} />
                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
                {importKeyWord ? null : (
                    <div style={styles.rd}>
                        <RadioGroup value={this.state.status} onChange={this.changeRadio}>
                            {statusOptions.map(i => (<RadioButton value={i.value}>{i.name}</RadioButton>))}
                        </RadioGroup>
                        <div style={styles.s}>
                            <Export
                                columns={columns}
                                title={exportTitle}
                                ids={keys}
                                queryData={this.getQueryData()}
                            />
                            <Button
                                style={styles.but}
                                icon="plus"
                                className="opt-but"
                                onClick={this.add}
                            >
                                添加
                </Button>
                            <Button onClick={this.showDelModal} icon="delete" className="opt-but">删除</Button>
                        </div>
                    </div>
                )}
                <Modal
                    title="删除选中工单"
                    visible={delVisible}
                    onOk={this.delete}
                    onCancel={() => this.setState({ delVisible: false })}
                >
                    确定要删除选择中的工单吗？
				</Modal>
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;

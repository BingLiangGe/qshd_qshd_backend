/**
 * Created by C:\Users\admin on 2018/12/26.
 */

import React, { Component } from 'react';
import { Button, Input, Select, Modal, message } from 'antd';
import Export from '../../components/export';
import { columns } from './table';
import RecordListFilter from "../recordList/filter"
import FilterBottons from "@/components/FilterBottons"

const styles = {
    main: {
        margin: '1em 0',
        // marginBottom: '3.7em'
    },
    select: {
        width: '10em'
    },
    input: {
        width: '16em',
        margin: '0 1em'
    },
    dr: {
        display: 'inline-block',
        paddingLeft: '1em',
        paddingRight: '1em',
    },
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
    searchBox: {
        padding: '10px',
        borderRadius: '6px'
    }
};

export const optionsIndex = [
    { name: '所属商名称', value: 'affiliatedEnterprises' },
];
export const optionsDetail = [
    { name: '车牌号', value: 'licensePlateNumber' },
    { name: '用户ID', value: 'userId' },
    { name: '用户昵称', value: 'userName' },
    { name: '电话号码', value: 'mobile' },
    { name: '车架号', value: 'frameNumber' },
];

export const workStatusIndex = [
    { name: '返点状态', value: '' },
    { name: '已确认', value: 3 },
    { name: '确认中', value: 1 },
];
export const workStatusDetail = [//暂时不用
    { name: '所属商', value: '' },
];

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: this.props.status ? 'licensePlateNumber' : 'affiliatedEnterprises',
            workStatusKey: '',
        };
    }

    getQueryData(reload) {
        const { key, keyWord, workStatusKey } = this.state;
        const parameter = this.props.status ? "enterpriseId" : "status"
        return {
            [key]: keyWord,
            [parameter]: workStatusKey,
            random: reload === 1 ? Math.random() : undefined,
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
        const { keys } = this.props;
        // this.setState({ modalVisible: false });
        // this.props.delete(keys);
    }

    search = (reload) => {
        // 收集参数，调用上层
        const data = this.getQueryData(reload);
        this.props.query(data);
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            key: this.props.status ? 'licensePlateNumber' : 'affiliatedEnterprises',
            keyWord: undefined,
            workStatusKey: '',
        }, this.search);
    }

    render() {
        const { key, workStatusKey, keyWord, modalVisible } = this.state;
        const { keys, exportTitle, recordMouth: { tableDisplay, list }, status } = this.props;
        const options = status ? optionsDetail : optionsIndex
        list.forEach(item => {
            workStatusDetail.push({ name: item.affiliatedEnterprises, value: item.enterpriseId })
        })
        return (
            <div style={styles.main}>
                {
                    status ? null : <RecordListFilter recordMouth={this.props.recordMouth} />
                }
                <div style={styles.searchBox}>
                    <Select style={styles.select} value={key} onChange={v => this.setState({ key: v, keyWord: undefined })}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={e => this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })} />

                    <div style={styles.dr}>
                        {
                            !status ? <Select style={styles.select} value={workStatusKey} onChange={v => this.setState({ workStatusKey: v })}>
                                {workStatusIndex.map(o => <Option value={o.value}>{o.name}</Option>)}
                            </Select> : null
                        }
                    </div>

                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
                {
                    status ? <div>
                        <p style={{ padding: "1.5em 10px" }}>车辆返惠详情</p>
                    </div> : null
                }
                <Modal
                    title="删除选项"
                    visible={modalVisible}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    确定要删除所选的选项吗？
				</Modal>
            </div>
        );
    }
}

export default IndexFilter;

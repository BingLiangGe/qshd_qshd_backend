/**
 * Created by C:\Users\Micheal.chen on 2018/10/29.
 */

import React, { Component } from 'react';
import { Button, Input, Select, Modal, message } from 'antd';
import Export from '../../components/export';
import { columns } from './table';
import DateRange, { dayToMoment } from "../../components/dateRange";
import FilterBottons from "@/components/FilterBottons"

const styles = {
    main: {
        margin: '1em 0',
        marginBottom: '3.7em'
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

export const options = [
    { name: '站点名称', value: 'name' },
    // { name: '电池Mac', value: 'mac' },
    // { name: '当前位置', value: 'location' },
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
            key: 'name',
            workStatusKey: '',
            dateRange: "",
        };
    }

    dateChange = dateRange => {
        this.setState({ dateRange });
    }

    getQueryData(reload) {
        const { key, keyWord, workStatusKey, dateRange } = this.state;
        return {
            [key]: keyWord,
            status: workStatusKey,
            random: reload === 1 ? Math.random() : undefined,
            beginTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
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

    // openModal = () => {
    // 	const { keys } = this.props;
    // 	if (keys && keys.length) {
    // 		this.setState({ modalVisible: true });
    // 	} else {
    // 		message.warn('请选择要删除的选项');
    // 	}
    // }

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
            key: '站点名称',
            keyWord: undefined,
            workStatusKey: '',
            dateRange: ""
        }, this.search);
    }

    render() {
        const { key, workStatusKey, keyWord, dateRange, modalVisible } = this.state;
        const { keys, exportTitle, cabinetDoorFaultList: { tableDisplay } } = this.props;
        return (
            <div style={styles.main}>
                <div style={styles.searchBox}>
                    <Select style={styles.select} value={key} onChange={v => this.setState({ key: v, keyWord: undefined })}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={e => this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })} />

                    {/*<div style={styles.dr}>*/}
                    {/*<Select style={styles.select} value={workStatusKey} onChange={v => this.setState({ workStatusKey: v })}>*/}
                    {/*{workStatus.map(o => <Option value={o.value}>{o.name}</Option>)}*/}
                    {/*</Select>*/}
                    {/*</div>*/}

                    <DateRange
                        defaultRange={[1, 7, 30, 0]}
                        defaultValue={dateRange}
                        style={styles.dr}
                        onChange={this.dateChange}
                    />

                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
                <div style={styles.rd}>
                    <Export
                        columns={columns}
                        title={exportTitle}
                        queryData={this.getQueryData()}
                        tableDisplay={tableDisplay}
                        ids={keys}
                    />
                    {/*<Button*/}
                    {/*type="primary"*/}
                    {/*style={styles.but}*/}
                    {/*onClick={this.props.add}*/}
                    {/*icon="plus"*/}
                    {/*className="opt-but"*/}
                    {/*>*/}
                    {/*添加*/}
                    {/*</Button>*/}
                    {/*<Button*/}
                    {/*icon="close"*/}
                    {/*type="primary"*/}
                    {/*className="opt-but"*/}
                    {/*onClick={this.openModal}*/}
                    {/*>*/}
                    {/*删除*/}
                    {/*</Button>*/}
                    {/*</div>*/}
                    {/*<Modal*/}
                    {/*title="删除选项"*/}
                    {/*visible={modalVisible}*/}
                    {/*onOk={this.delete}*/}
                    {/*onCancel={() => this.setState({ modalVisible: false })}*/}
                    {/*>*/}
                    {/*确定要删除所选的选项吗？*/}
                    {/*</Modal>*/}
                </div>
            </div>
        );
    }
}

export default IndexFilter;

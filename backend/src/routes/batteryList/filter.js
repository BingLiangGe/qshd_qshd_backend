import React, { Component } from 'react';
import { Button, Input, Select, message, Radio } from 'antd';
import Export from '../../components/export';
import ImportPage from './importModal';
import { columns } from './table';
import Pc from "../../components/permissionControl";
import { api as apiPaths } from "../../services/batteryList";

const RadioGroup = Radio.Group;
const RadioButton = Radio.Button;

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
        // float: 'right',
        paddingTop: '10px',
        paddingRight: '1em'
    },
    searchBox: {
        padding: '10px',
        borderRadius: '6px'
    }
};

export const options = [
    { name: '电池条码', value: 'barCode' },
    { name: '电池Mac', value: 'mac' },
    { name: '当前位置', value: 'location' },
];

export const workStatus = [
    { name: '设备状态', value: '' },
    { name: '在线', value: 1 },
    { name: '离线', value: 2 }
];

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'barCode',
            onlineStatus: '',
            cityListStatus: '',
            keyWord: '',
            activateStatus: ''
        };
    }

    getQueryData(reload) {
        const { key, keyWord, onlineStatus, cityListStatus, activateStatus } = this.state;
        return {
            keyword: keyWord || undefined,
            search: key || undefined,
            onlineStatus,
            city: cityListStatus,
            activateStatus: activateStatus,
            random: reload === 1 ? Math.random() : undefined,
        };
    }

    change = e => {
        this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") });
    }

    keyChange = key => {
        this.setState({ key, keyWord: '' });
    }

    workStatusKeyChange = key => {
        this.setState({ onlineStatus: key });
    }

    cityListChange = key => {
        this.setState({ cityListStatus: key });
    }
    changeRadio = e => {
        this.setState({ activateStatus: e.target.value }, this.search);
    }

    search = (reload) => {
        // 收集参数，调用上层
        const data = this.getQueryData(reload);
        const { keyword, search } = data;
        if (search === 'location' && keyword) {
            const arr = keyword.split(',');
            if (arr.length && arr.length !== 2) {
                message.warning('经纬度格式不正确');
                return;
            }
        }
        this.props.query(data);
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            key: 'barCode',
            keyWord: '',
            onlineStatus: '',
            cityListStatus: '',
            activateStatus: '',
        }, this.search);
    }

    onCancel = (e) => {
        this.setState({ importVisible: false });
        if (e) this.search();
    }

    render() {
        const { key, onlineStatus, cityListStatus, keyWord, importVisible, activateStatus } = this.state;
        const { keys, exportTitle, batteryList: { tableDisplay, cityList }, dispatch } = this.props;
        return (
            <div style={styles.main}>
                <div style={styles.searchBox}>
                    <Select style={styles.select} value={key} onChange={this.keyChange}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder={key === 'location' ? '输入经纬度：latitude,longitude' : '输入关键字'} style={styles.input} value={keyWord} onChange={this.change} />

                    <div style={styles.dr}>
                        <Select style={styles.select} value={onlineStatus} onChange={this.workStatusKeyChange}>
                            {workStatus.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>
                    <div style={styles.dr}>
                        <Select style={styles.select} value={cityListStatus} onChange={this.cityListChange}>
                            {cityList.map(o => <Option value={o.value}>{o.name}</Option>)}
                        </Select>
                    </div>

                    <div style={styles.s}>
                        <Button
                            type="primary"
                            style={styles.but}
                            onClick={this.search}
                            icon="search"
                            className="search"
                        >搜索</Button>
                        <Button onClick={this.reset} icon="sync">重置</Button>
                    </div>
                </div>
                <div style={styles.rd}>
                    <Pc url={apiPaths.query}>
                        <RadioGroup value={activateStatus} onChange={this.changeRadio}>
                            <RadioButton value="">全部</RadioButton>
                            <RadioButton value="2">激活</RadioButton>
                            <RadioButton value="3">丢失</RadioButton>
                        </RadioGroup>
                    </Pc>
                    <div style={styles.s}>
                        <Button icon="upload" className="opt-but" style={styles.but} onClick={() => this.setState({ importVisible: true })}>导入</Button>
                        <Export
                            columns={columns}
                            title={exportTitle}
                            queryData={this.getQueryData()}
                            tableDisplay={tableDisplay}
                            ids={keys}
                        />
                    </div>
                </div>
                <ImportPage visible={importVisible} onCancel={this.onCancel} dispatch={dispatch} />
            </div>
        );
    }
}

export default Filter;

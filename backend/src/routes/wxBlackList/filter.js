
import React, { Component } from 'react';
import { Button, Input, Modal, Select, message } from 'antd';
import Export from '../../components/export';
import { columns } from './table';
import /*WxFilter,*/ { styles, /*options1, options2*/ } from '../wxList/filter';
import { isReleaseVersion } from "../../components/permissionControl";
import { api as apiPath } from "../../services/feedback";
import DateRange, { dayToMoment } from "../../components/dateRange";

export const options = [
    { name: '用户ID', value: 'userId' },
    { name: '用户昵称', value: 'nickname' },
    { name: '手机号码', value: 'mobile' },
];

export const options1 = [
    { name: '性别', value: '' },
    { name: '男', value: 1 },
    { name: '女', value: 2 }
];
export const options2 = [
    { name: '是否绑定手机', value: '' },
    { name: '是', value: 1 },
    { name: '否', value: 0 }
];

class Filter extends Component {

    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'userId',
            key1: '',
            key2: '',
            keyWord: '',
            dateRange: dayToMoment(0),
            agentFlag: true
        };
    }

    componentDidMount() {
        if (this.props.agentFlag != 10) {
            this.setState({
                agentFlag: this.props.agentFlag
            })
        }
    }

    getQueryData() {
        const { key, keyWord, key1, key2, dateRange = [] } = this.state;
        console.log(key)
        return {
            [key]: keyWord || undefined,
            // nickname: keyWord || undefined,
            gender: key1 || undefined,
            hasMobile: key2 === '' ? undefined : key2,
            startTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : undefined,
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : undefined,
            status: 2
        };
    }

    openModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) this.setState({ modalVisible: true });
        else message.warning('请选择要移出黑名单的用户');
    }

	/*reset = () => {
		// 清理参数，调用上层
		this.setState({
			key1: '',
			key2: '',
			key3: 'userId',
			keyWord: '',
			dateRange: []
		}, this.search);
	}*/

    reset = () => {
        const { keyWord, key1, key2, dateRange } = this.state;
        // 清理参数，调用上层
        this.setState({
            key1: '',
            key2: '',
            keyWord: '',
            dateRange: dayToMoment(0)
        });
        this.props.query({
            nickname: '',
            gender: '',
            hasMobile: '',
            begin: '',
            end: '',
            status: 2
        });
    }

    search = () => {
        // 收集参数，调用上层
        this.props.query(this.getQueryData());
    }

    change = e => {
        this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") });
    }

    keyChange = key => {
        this.setState({ key, keyWord: '' });
    }

    keyChange1 = key => {
        this.setState({ key1: key });
    }
    keyChange2 = key => {
        this.setState({ key2: key });
    }

    delete = () => {
        const { keys } = this.props;
        this.setState({ modalVisible: false });
        this.props.delete(keys);
    }

    dateChange = dateRange => {
        this.setState({ dateRange });
    }

    render() {
        const { key, key1, key2, keyWord, dateRange, modalVisible } = this.state;
        const { keys, exportTitle, tableDisplay } = this.props;
        const isRelease = isReleaseVersion(tableDisplay, apiPath.queryUser);
        return (
            <div style={styles.main}>
                <div>
                    <Select style={styles.select1} value={key} onChange={this.keyChange}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input
                        onPressEnter={this.search}
                        placeholder={isRelease ? '输入关键字' : '请输入用户账号'}
                        style={styles.input}
                        value={keyWord}
                        onChange={this.change}
                    />
                    <Select style={styles.select} value={key1} onChange={this.keyChange1}>
                        {options1.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Select style={styles.select} value={key2} onChange={this.keyChange2}>
                        {options2.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <DateRange
                        defaultRange={[7, 30, 0]}
                        value={dateRange}
                        style={styles.dr}
                        onChange={this.dateChange}
                    />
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
                <div>
                    <h3 style={styles.tie}>黑名单用户列表</h3>
                    <div style={styles.bv}>
                        <Export
                            columns={columns}
                            title={exportTitle}
                            queryData={this.getQueryData()}
                            ids={keys}
                        />
                        <Button type="primary" onClick={this.openModal} icon="close" className="opt-but">移出黑名单</Button>
                    </div>
                </div>
                <Modal
                    title="移出黑名单"
                    visible={modalVisible}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    确定要将选中的用户移出黑名单？
				</Modal>
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;

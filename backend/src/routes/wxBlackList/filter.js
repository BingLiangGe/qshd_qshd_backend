
import React, { Component } from 'react';
import { Button, Input, Modal, Select, message } from 'antd';
import Export from '../../components/export';
import { columns } from './table';
import /*WxFilter,*/ { styles, /*options1, options2*/ } from '../wxList/filter';
import { isReleaseVersion } from "../../components/permissionControl";
import { api as apiPath } from "../../services/feedback";
import DateRange, { dayToMoment } from "../../components/dateRange";
import { keyInputChange } from "@/utils/util"
import FillterComponent from "@/components/pages/FillterComponent"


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

    delete = () => {
        const { keys } = this.props;
        this.setState({ modalVisible: false });
        this.props.delete(keys);
    }

    render() {
        const { key, dateRange, modalVisible } = this.state;
        const { keys, exportTitle, tableDisplay } = this.props;
        const isRelease = isReleaseVersion(tableDisplay, apiPath.queryUser);
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                        onInputChange: (e, that) => { that.setState({ keyWord: keyInputChange(e, { int: that.state.key === "userId" }) }) }
                    }}
                    searchDateRange={{
                        dateRange,
                        defaultRange: [7, 30, 0],
                    }}
                    searchButtons={{
                        searchCallBack: this.props.query,
                        beginParamName: "startTime",
                    }}
                    exportObj={{ columns, exportTitle, tableDisplay, ids: keys }}
                    workStatusList={[
                        {
                            key: "gender",
                            options: options1,
                            initKey: "",
                        },
                        {
                            key: "hasMobile",
                            options: options2,
                            initKey: "",
                        },
                    ]}
                    otherParams={{ status: 2 }}
                />
                {/* <div>
                    <Select style={styles.select1} value={key} onChange={this.keyChange}>
                        {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input
                        onPressEnter={this.search}
                        placeholder={isRelease ? '输入关键字' : '请输入用户账号'}
                        style={styles.input}
                        value={keyWord}
                        onChange={(e) => { this.setState({ keyWord: keyInputChange(e, { int: this.state.key === "userId" }) }) }}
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
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div> */}
                <div>
                    <h3 style={styles.tie}>黑名单用户列表</h3>
                    <div style={styles.bv}>
                        {/* <Export
                            columns={columns}
                            title={exportTitle}
                            queryData={this.getQueryData()}
                            ids={keys}
                        /> */}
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

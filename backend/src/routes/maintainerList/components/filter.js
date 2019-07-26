import React, { Component } from 'react';
import { connect } from 'dva';
import { Select, Button, Input, message } from 'antd';
import FilterBottons from "@/components/FilterBottons"

const Option = Select.Option;

const selOptions = [
    { value: 'nickname', label: '用户账号' },
    { value: 'mobile', label: '联系方式' },
];

const faultStatusOpt = [
    { value: '0', label: '未修复' },
    { value: '1', label: '已修复' },
];

const sty = {
    flexContent: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 15px',
    },
    faultStatus: {
        // margin: '0 15px',
        marginRight: 15,
    },
    line: {
        width: 1,
        backgroundColor: '#000',
    }
};

@connect(
    ({ maintainerList }) => ({ maintainerList })
)
export default class Filter extends Component {

    state = {
        flag: 'nickname',
        keyword: '',
    }

    openAddModal = () => {
        const { dispatch } = this.props;
        dispatch({
            type: 'maintainerList/updateState',
            payload: {
                addVisible: true,
            }
        });
    }

    remove = () => {
        const { dispatch, maintainerList: { selectedKeys } } = this.props;
        if (!selectedKeys.length) {
            message.warn('请选择要删除的维护人员!');
            return;
        }
        dispatch({
            type: 'maintainerList/remove',
            payload: selectedKeys,
        });
    }

    flagChange = (e) => {
        this.setState({
            flag: e,
        });
    }

    inputChange = (e) => {
        this.setState({
            keyword: e.target.value,
        });
    }

    search = () => {
        const { flag, keyword } = this.state;
        const { dispatch } = this.props;
        dispatch({
            type: 'maintainerList/query',
            payload: {
                query: {
                    [flag]: keyword,
                }
            }
        });
    }

    reset = () => {
        const { dispatch } = this.props;
        this.setState({
            flag: 'nickname',
            keyword: '',
        });
        dispatch({
            type: 'maintainerList/query',
        });
    }

    render() {
        const { flag, keyword } = this.state;
        const selectAfter = (
            <Select onChange={this.flagChange} value={flag}>
                {selOptions.map(s => (<Option value={s.value}>{s.label}</Option>))}
            </Select>
        );
        return (
            <div>
                <div style={sty.flexContent}>
                    <Input onChange={this.inputChange} value={keyword} style={{ width: '25em' }} addonBefore={selectAfter} />
                    <div className="line" />
                    <span style={sty.faultStatus}>故障状态</span>
                    <Select style={{ minWidth: '10em' }} defaultValue="0">
                        {faultStatusOpt.map(s => (<Option value={s.value}>{s.label}</Option>))}
                    </Select>
                    <div style={{ flex: 1 }} />
                    <FilterBottons search={this.search} reset={this.reset} />
                </div>
                <div style={{ clear: 'both', overflow: 'hidden', paddingRight: 15 }}>
                    <Button onClick={this.remove} style={{ float: 'right', margin: '1em 0', marginLeft: '1em' }}>删除</Button>
                    <Button onClick={this.openAddModal} style={{ float: 'right', margin: '1em 0' }}>添加</Button>
                </div>
            </div>
        );
    }
}

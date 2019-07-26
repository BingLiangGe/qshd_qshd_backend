/**
 * 分润规则筛选
 */
import React from 'react';
import { Link } from 'dva/router';
import { Button, Input, Select, Modal, message } from 'antd';
import { remove } from '../../services/shareBenefitRule';
import { isSuccess } from '../../configs/error';
import Filter, { styles } from '../../components/filter';
import DateRange, { dayToMoment, dayToDateString } from '../../components/dateRange';
import Export from '../../components/export';
import { columns } from './table';
import FilterBottons from "@/components/FilterBottons"

const options = [
    { value: 'shareBenefitRuleName', name: '分润规则名称' },
    { value: 'operatorName', name: '分润对象' }
];

class DeviceFilter extends Filter {
    state = {
        key: 'shareBenefitRuleName',
        keyWord: '',
        dateRange: dayToMoment(1),
        modal: false
    }
    defaultState = { ...this.state }

    getQueryData() {
        const { keyWord, key, dateRange } = this.state;
        return {
            [key]: keyWord,
            begin: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : '',
            end: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : '',
        };
    }

    pretreatment(data) {
        if (data.keyWord) {
            data[data.key] = data.keyWord;
            delete data.key;
            delete data.keyWord;
        }
        if (data.dateRange && data.dateRange.length) {
            data.begin = data.dateRange[0].format('YYYY-MM-DD HH:mm:ss');
            data.end = data.dateRange[1].format('YYYY-MM-DD HH:mm:ss');
        } else {
            const [begin, end] = dayToDateString(1);
            data.begin = '';
            data.end = '';
        }
        delete data.dateRange;
        delete data.modal;
        return data;
    }

    delete = async () => {
        // 删除规则
        const { selectKeys, onChange, clean } = this.props;
        this.setState({ modal: false });
        const res = await remove(selectKeys);
        if (isSuccess(res)) {
            onChange({ ...this.state });
            clean([]);
            message[res.data.includes('成功') ? 'success' : 'warn'](res.data);
        }
    }

    showModal = () => {
        const { selectKeys } = this.props;
        if (selectKeys && selectKeys.length) this.setState({ modal: true });
        else message.warning('请选择分润规则');
    }

    render() {
        const { key, keyWord, dateRange, modal } = this.state;
        const { selectKeys, exportTitle } = this.props;
        return (
            <div style={styles.searchBox}>
                <Select style={styles.select} value={key} onChange={key => this.setState({ key, keyWord: '' })}>
                    {options.map(o => <Option value={o.value}>{o.name}</Option>)}
                </Select>
                <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={e => this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })} />

                <div style={styles.dr} >
                    <DateRange value={dateRange} onChange={v => this.setState({ dateRange: v })} defaultRange={[1, 7, 30, 0]} />
                </div>

                <div style={styles.s}>
                    <FilterBottons search={this.search} reset={this.reset} />
                </div>
                <div style={styles.bv}>
                    <Export
                        columns={columns}
                        title={exportTitle}
                        ids={selectKeys}
                        queryData={this.getQueryData()}
                    />
                    <Link to="/shareBenefitRule/new">
                        <Button
                            style={styles.but}
                            icon="plus"
                            className="opt-but"
                        >
                            添加
						</Button>
                    </Link>
                    <Button onClick={this.showModal} icon="delete" className="opt-but">删除</Button>
                </div>
                <Modal
                    title="删除选中的分润规则"
                    visible={modal}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modal: false })}
                >
                    确定要删除选中的分润规则吗？
				</Modal>
            </div>
        );
    }
}

export default DeviceFilter;

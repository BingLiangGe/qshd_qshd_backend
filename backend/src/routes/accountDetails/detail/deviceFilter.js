/**
 * 设备筛选
 */
import React from 'react';
import { Button, Input, Select } from 'antd';
import { connect } from 'dva';
import Filter, { styles } from '../../../components/filter';
import { options, options1, workStatusLease, workStatusGdms, onlineStatus } from '../../device/filter';
import { api as apiPaths } from '../../../services/device';
import { isReleaseVersion } from '../../../components/permissionControl';
import FilterBottons from "@/components/FilterBottons"

@connect(({ app }) => ({ user: app.user }))
class DeviceFilter extends Filter {
    state = {
        key: 'mac',
        keyWord: '',
        workStatusKey: '',
        onlineStatusKey: ''
    }
    defaultState = { ...this.state }

    pretreatment(data) {
        const { workStatusKey, onlineStatusKey, ...d } = data;
        if (d.keyWord) {
            d[data.key] = d.keyWord;
            delete d.key;
            delete d.keyWord;
        }
        return {
            ...d,
            workStatus: workStatusKey,
            onlineStatus: onlineStatusKey
        };
    }

    render() {
        const { user } = this.props;
        const { key, workStatusKey, onlineStatusKey, keyWord } = this.state;
        const isRelease = isReleaseVersion(user.permissions, apiPaths.query);

        return (
            <div style={styles.searchBox}>
                <Select style={styles.select} value={key} onChange={key => this.setState({ key })}>
                    {(isRelease ? options : options1).map(o => <Option value={o.value}>{o.name}</Option>)}
                </Select>
                <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={e => this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") })} />

                <div style={styles.dr}>
                    <Select style={styles.select} value={workStatusKey} onChange={workStatusKey => this.setState({ workStatusKey })}>
                        {(isRelease ? workStatusLease : workStatusGdms).map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                </div>

                <div style={styles.dr} >
                    <Select style={styles.select} value={onlineStatusKey} onChange={onlineStatusKey => this.setState({ onlineStatusKey })}>
                        {onlineStatus.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                </div>

                <div style={styles.s}>
                    <FilterBottons search={this.search} reset={this.reset} />
                </div>
            </div>
        );
    }
}

export default DeviceFilter;

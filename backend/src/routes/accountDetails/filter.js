
import React, { Component } from 'react';
import { Link } from 'dva/router';
import { Button, Input, Modal, Select, message } from 'antd';
import AreaSelect from '../../components/areaSelect';
import Pc, { isReleaseVersion } from '../../components/permissionControl';
import { api as agentApi } from '../../services/accountDetails';
import { connect } from 'dva';
import Export from '../../components/export';
import { columns } from './table';
import FilterBottons from "@/components/FilterBottons"

const styles = {
    main: {
        marginTop: '1em',
    },
    bv: {
        float: 'right',
        paddingTop: '20px'
    },
    select: {
        width: '12em',
        paddingLeft: '1em',
        marginRight: '10px'
    },
    rp: {
        display: 'inline-block',
        width: '200px',
        borderLeft: '1px solid #ccc',
        paddingLeft: '10px',
    },
    input: {
        width: '12em',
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
    },
    tie: {
        fontSize: '18px',
        paddingLeft: '15px',
        paddingBottom: '5px',
        paddingTop: '20px',
        display: 'inline-block'
    },
    div: {
        padding: '0 1em',
        borderLeft: '1px solid #ccc',
        display: 'inline'
    }
};


const agentNameList = [
    { name: '企业名称', value: 'companyName' },
    { name: '负责人名称', value: 'companyUsername' },
    { name: '负责人电话', value: 'companyMobile' }
];

@connect(({ app }) => ({ user: app.user }))
class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key1: 'companyName',
            key2: '',
            keyWord: '',
            isReleaseVersion: false,
        };
    }

    componentWillMount() {
        const { user: { permissions } } = this.props;
    }

    delete = () => {
        this.setState({ modalVisible: false });
        this.props.sureDelete();
    }
    openModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) this.setState({ modalVisible: true });
        else message.warning('请选择要删除的运营商');
    }

    change = e => {
        this.setState({ keyWord: e.target.value.replace(/(^\s*)|(\s*$)/g, "") });
    }
    keyChange1 = key => {
        this.setState({ key1: key });
    }
    keyChange2 = key => {
        this.setState({ key2: key });
    }

    search = () => {
        const { query, user: { permissions } } = this.props;
        const { key1, keyWord, key2 } = this.state;
        const isRelease = isReleaseVersion(permissions, agentApi.querybase);
        let queryData = {
            [key1]: keyWord,
            status: key2,
        };
        console.dir(this.area.getValue())
        //if (isRelease) {
        const labels = this.area.getValue();
        const [province, city, area] = labels;
        queryData = { ...queryData, province, city, area };
        //}
        for (const k in queryData) {
            queryData[k] ? null : delete queryData[k];
        }
        query(queryData);
    }

    getQueryData() {
        const { key1, keyWord, key2 } = this.state;
        const labels = this.area ? this.area.getValue() : [];
        const [province, city, area] = labels;
        const queryData = {
            [key1]: keyWord,
            status: key2,
            province, city, area
        };
        for (const k in queryData) {
            queryData[k] ? null : delete queryData[k];
        }
        return queryData;
    }

    reset = () => {
        const { user: { permissions } } = this.props;
        const isRelease = isReleaseVersion(permissions, agentApi.querybase);
        if (isRelease) {
            this.area.setValue([], '', () => {
                this.setState({
                    key1: '企业名称',
                    keyWord: '',
                    key2: '',
                }, this.search);
            });
            return;
        }
        this.setState({
            key1: '企业名称',
            keyWord: '',
            key2: '',
        }, this.search);
    }

    render() {
        const { key1, key2, keyWord, modalVisible, } = this.state;
        const { user: { permissions = [] }, exportTitle, keys, tableDisplay } = this.props;
        const isRelease = isReleaseVersion(permissions, agentApi.querybase);
        return (
            <div style={styles.main}>
                <div>
                    <Select style={styles.select} value={key1} onChange={this.keyChange1}>
                        {agentNameList.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={this.change} />
                    <div style={styles.div}>
                        <AreaSelect placeholder="请选择所属省市区" ref={d => this.area = d} />
                    </div>

                    <div style={{ ...styles.s, marginLeft: "1em" }}>
                        <Link to="/accountDetails/add"><Button icon="sync">添加</Button>	</Link>
                    </div>
                    <div style={styles.s}>
                        <FilterBottons search={this.search} />
                    </div>

                </div>
                <div>
                    <h3 style={styles.tie}>企业账户列表</h3>
                    <div style={styles.bv}>
                        <Export
                            columns={columns}
                            title={exportTitle}
                            queryData={this.getQueryData()}
                            ids={keys}
                            tableDisplay={tableDisplay}
                        />
                    </div>
                </div>
            </div >
        );
    }
}

Filter.propTypes = {

};

export default Filter;

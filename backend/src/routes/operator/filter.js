
import React, { Component } from 'react';
import { Link } from 'dva/router';
import { Button, Input, Modal, Select, message } from 'antd';
import AreaSelect from '../../components/areaSelect';
import Export from '../../components/export';
import { columns } from './table';
import FilterBottons from "@/components/FilterBottons"

const styles = {
    main: {
        margin: '1em 0'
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
        paddingBottom: '10px',
        paddingTop: '20px',
        display: 'inline-block'
    },
    div: {
        padding: '0 1em',
        borderRight: '1px solid #ccc',
        borderLeft: '1px solid #ccc',
        display: 'inline'
    }
};

const options1 = [
    { name: '运营商名称', value: 'name' },
];
const options2 = [
    { name: '请选择运营商状态', value: '' },
    { name: '等待分配', value: '1' },
    { name: '正常', value: '2' },
    { name: '暂停运营', value: '3' }
];

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key1: 'name',
            key2: '',
            keyWord: '',
        };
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

    delete = () => {
        const { keys } = this.props;
        this.setState({ modalVisible: false });
        this.props.sureDelete(keys);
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
        const { query } = this.props;
        query(this.getQueryData());
    }


    reset = () => {
        this.area.setValue([], '', () => {
            this.setState({
                key1: 'name',
                keyWord: '',
                key2: '',
            }, this.search);
        });
    }

    render() {
        const { key1, key2, keyWord, modalVisible } = this.state;
        const { keys, exportTitle } = this.props;
        return (
            <div style={styles.main}>
                <div>
                    <Select style={styles.select} value={key1} onChange={this.keyChange1}>
                        {options1.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={keyWord} onChange={this.change} />
                    <div style={styles.div}>
                        <AreaSelect placeholder="请选择所属省市区" ref={d => this.area = d} />
                    </div>
                    <Select style={styles.select} value={key2} onChange={this.keyChange2}>
                        {options2.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
                <div>
                    <h3 style={styles.tie}>运营商列表</h3>
                    <div style={styles.bv}>
                        <Export
                            columns={columns}
                            title={exportTitle}
                            queryData={this.getQueryData()}
                            ids={keys}
                        />
                        <Link to="/operatorList/add">
                            <Button
                                style={styles.but}
                                icon="plus"
                                className="opt-but"
                            >
                                添加
							</Button>
                        </Link>
                        <Button onClick={this.openModal} icon="delete" className="opt-but">删除</Button>
                    </div>
                </div>
                <Modal
                    title="删除运营商"
                    visible={modalVisible}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    确定要删除选中的运营商？
				</Modal>
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;

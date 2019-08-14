
import React, { Component } from 'react';
import { Button, Input, Modal, Select, message, Form } from 'antd';
import DateRange from '../../components/dateRange';
import Export from '../../components/export';
import { api } from '../../services/wxList';
import { columns } from './table';
import Pc, { isReleaseVersion } from '../../components/permissionControl';
import { api as apiPath } from '../../services/feedback';
import FilterBottons from "@/components/FilterBottons"
import RemarksValidator from "../../components/remarksValidator"

const FormItem = Form.Item;

export const styles = {
    main: {
        margin: '1em 0'
    },
    bv: {
        float: 'right',
        paddingTop: '20px'
    },
    select1: {
        width: '10em'
    },
    select: {
        width: '10em',
        paddingLeft: '1em',
        borderLeft: '1px solid #ccc',
        marginRight: '10px'
    },
    rp: {
        display: 'inline-block',
        width: '200px',
        borderLeft: '1px solid #ccc',
        paddingLeft: '10px',
    },
    input: {
        width: '10em',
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
    }
};

export const options = [
    { name: '用户ID', value: 'userId' },
    { name: '用户昵称', value: 'nickname' },
    { name: '手机号码', value: 'mobile' }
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
@Form.create()
class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'userId',
            key1: '',
            key2: '',
            keyWord: '',
            dateRange: [],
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

    getQueryData = () => {
        const { key, keyWord, key1, key2, dateRange } = this.state;
        return {
            [key]: keyWord || undefined,
            gender: key1 || undefined,
            hasMobile: key2 === '' ? undefined : key2,
            startTime: dateRange[0] ? dateRange[0].format('YYYY-MM-DD HH:mm:ss') : undefined,
            endTime: dateRange[1] ? dateRange[1].format('YYYY-MM-DD HH:mm:ss') : undefined,
            status: 1
        };
    }

    delete = () => {
        const { keys, form: { validateFields } } = this.props
        validateFields((err, values) => {
            let errorFlag = false
            if (err) {
                errorFlag = true
            }
            if (errorFlag) {
                return
            }
            values = { ...values, ...{ userIds: keys } }
            this.setState({ modalVisible: false })
            this.props.delete(values)
        });
    }

    openModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) this.setState({ modalVisible: true });
        else message.warning('请选择要移入黑名单的用户');
    }

    dateChange = dateRange => {
        this.setState({ dateRange });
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

    search = () => {
        // 收集参数，调用上层
        this.props.query(this.getQueryData());
    }


    reset = () => {
        const { keyWord, key1, key2, dateRange } = this.state;
        // 清理参数，调用上层
        this.setState({
            key1: '',
            key2: '',
            keyWord: '',
            dateRange: ['', '']
        });
        this.props.query({
            nickname: '',
            gender: '',
            hasMobile: '',
            begin: '',
            end: '',
            status: 1,
        });
    }

    render() {
        const { key, key1, key2, keyWord, dateRange, modalVisible } = this.state;
        const { keys, exportTitle, tableDisplay, form, loading } = this.props;
        const isRelease = isReleaseVersion(tableDisplay, apiPath.queryUser);
        const loadingFlag = loading.effects["wxList/moveIn"]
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
                        {options1.map(o => <Option value={o.value} key={o.name}>{o.name}</Option>)}
                    </Select>
                    <Select style={styles.select} value={key2} onChange={this.keyChange2}>
                        {options2.map(o => <Option value={o.value} key={o.name}>{o.name}</Option>)}
                    </Select>
                    <DateRange
                        defaultRange={[7, 30, 0]}
                        defaultValue={dateRange}
                        style={styles.dr}
                        onChange={this.dateChange}
                    />
                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
                <div>
                    <h3 style={styles.tie}>用户列表</h3>
                    <div style={styles.bv}>
                        <Export
                            tableDisplay={tableDisplay}
                            columns={columns}
                            title={exportTitle}
                            queryData={this.getQueryData()}
                            ids={keys}
                        />
                        <Pc url={api.movein}>
                            {
                                !this.state.agentFlag ? <Button onClick={this.openModal} icon="close" className="opt-but">移入黑名单</Button> : null
                            }
                        </Pc>
                    </div>
                </div>
                <Modal
                    title="移入黑名单"
                    visible={modalVisible}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    <Form horizontal onSubmit={this.delete}>
                        <RemarksValidator
                            name="reason"
                            message="请填写拉黑原因, 字数最多120位"
                            label=""
                            loadingFlag={loadingFlag}
                            formItemLayout={{
                                labelCol: { span: 0 },
                                wrapperCol: { span: 22 },
                            }}
                            required={true}
                            form={form}
                        />
                    </Form>
                </Modal>
            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;
